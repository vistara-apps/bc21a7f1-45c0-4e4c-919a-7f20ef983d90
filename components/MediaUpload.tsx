'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, Image, Mic, Video, File, Play, Pause } from 'lucide-react';
import { 
  MediaFile, 
  MediaProcessor, 
  MediaValidation, 
  DEFAULT_MEDIA_OPTIONS,
  AudioUtils 
} from '@/lib/media-utils';

interface MediaUploadProps {
  onFilesChange: (files: MediaFile[]) => void;
  maxFiles?: number;
  acceptedTypes?: string[];
  disabled?: boolean;
}

export function MediaUpload({ 
  onFilesChange, 
  maxFiles = 5, 
  acceptedTypes = DEFAULT_MEDIA_OPTIONS.allowedTypes,
  disabled = false 
}: MediaUploadProps) {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRefs = useRef<Map<string, HTMLAudioElement>>(new Map());
  const mediaProcessor = new MediaProcessor();

  const handleFiles = useCallback(async (files: FileList | File[]) => {
    if (disabled) return;
    
    setIsProcessing(true);
    setError(null);

    try {
      const fileArray = Array.from(files);
      
      // Check if adding these files would exceed the limit
      if (mediaFiles.length + fileArray.length > maxFiles) {
        throw new Error(`Cannot upload more than ${maxFiles} files total`);
      }

      const processedFiles = await mediaProcessor.processMultipleFiles(fileArray, {
        ...DEFAULT_MEDIA_OPTIONS,
        maxFiles,
        allowedTypes: acceptedTypes,
      });

      const updatedFiles = [...mediaFiles, ...processedFiles];
      setMediaFiles(updatedFiles);
      onFilesChange(updatedFiles);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process files');
    } finally {
      setIsProcessing(false);
    }
  }, [mediaFiles, maxFiles, acceptedTypes, disabled, onFilesChange]);

  const removeFile = useCallback((fileId: string) => {
    const updatedFiles = mediaFiles.filter(f => f.id !== fileId);
    setMediaFiles(updatedFiles);
    onFilesChange(updatedFiles);
    
    // Clean up audio reference
    const audio = audioRefs.current.get(fileId);
    if (audio) {
      audio.pause();
      audioRefs.current.delete(fileId);
    }
    
    // Stop playing if this was the playing audio
    if (playingAudio === fileId) {
      setPlayingAudio(null);
    }
    
    mediaProcessor.removeProcessedFile(fileId);
  }, [mediaFiles, onFilesChange, playingAudio]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  }, [handleFiles]);

  const toggleAudioPlayback = useCallback((fileId: string, audioUrl: string) => {
    const currentAudio = audioRefs.current.get(fileId);
    
    if (currentAudio) {
      if (playingAudio === fileId) {
        currentAudio.pause();
        setPlayingAudio(null);
      } else {
        // Pause any other playing audio
        audioRefs.current.forEach((audio, id) => {
          if (id !== fileId) audio.pause();
        });
        
        currentAudio.play();
        setPlayingAudio(fileId);
      }
    } else {
      // Create new audio element
      const audio = new Audio(audioUrl);
      audio.onended = () => setPlayingAudio(null);
      audio.onpause = () => setPlayingAudio(null);
      
      audioRefs.current.set(fileId, audio);
      audio.play();
      setPlayingAudio(fileId);
    }
  }, [playingAudio]);

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="w-5 h-5" />;
      case 'audio':
        return <Mic className="w-5 h-5" />;
      case 'video':
        return <Video className="w-5 h-5" />;
      default:
        return <File className="w-5 h-5" />;
    }
  };

  const renderMediaPreview = (mediaFile: MediaFile) => {
    switch (mediaFile.type) {
      case 'image':
        return (
          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white bg-opacity-10">
            <img
              src={mediaFile.thumbnail || mediaFile.url}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        );
      
      case 'audio':
        return (
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <button
              onClick={() => toggleAudioPlayback(mediaFile.id, mediaFile.url)}
              className="text-white hover:scale-110 transition-transform"
            >
              {playingAudio === mediaFile.id ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>
          </div>
        );
      
      case 'video':
        return (
          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white bg-opacity-10">
            <video
              src={mediaFile.url}
              className="w-full h-full object-cover"
              muted
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
              <Video className="w-6 h-6 text-white" />
            </div>
          </div>
        );
      
      default:
        return (
          <div className="w-16 h-16 rounded-lg bg-gray-500 flex items-center justify-center">
            <File className="w-6 h-6 text-white" />
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200
          ${dragActive 
            ? 'border-white border-opacity-60 bg-white bg-opacity-10' 
            : 'border-white border-opacity-30 hover:border-opacity-50'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={handleFileInput}
          className="hidden"
          disabled={disabled}
        />
        
        {isProcessing ? (
          <div className="space-y-3">
            <div className="animate-spin w-8 h-8 border-2 border-white border-opacity-30 border-t-white rounded-full mx-auto"></div>
            <p className="text-white text-opacity-70">Processing files...</p>
          </div>
        ) : (
          <div className="space-y-3">
            <Upload className="w-8 h-8 text-white text-opacity-70 mx-auto" />
            <div>
              <p className="text-white font-medium">
                {dragActive ? 'Drop files here' : 'Click to upload or drag and drop'}
              </p>
              <p className="text-white text-opacity-70 text-sm mt-1">
                Images, audio, or video files (max {maxFiles} files, 10MB each)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="glass-card p-4 bg-red-500 bg-opacity-20 border-red-400 border-opacity-30">
          <p className="text-red-200 text-sm">{error}</p>
        </div>
      )}

      {/* File List */}
      {mediaFiles.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-white font-medium">Attached Files ({mediaFiles.length}/{maxFiles})</h4>
          <div className="space-y-2">
            {mediaFiles.map((mediaFile) => (
              <div key={mediaFile.id} className="glass-card p-4">
                <div className="flex items-center space-x-4">
                  {/* Preview */}
                  {renderMediaPreview(mediaFile)}
                  
                  {/* File Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      {getFileIcon(mediaFile.type)}
                      <span className="text-white font-medium text-sm truncate">
                        {mediaFile.file.name}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-white text-opacity-70">
                      <span>{MediaValidation.formatFileSize(mediaFile.size)}</span>
                      {mediaFile.duration && (
                        <span>{AudioUtils.formatDuration(mediaFile.duration)}</span>
                      )}
                      <span className="capitalize">{mediaFile.type}</span>
                    </div>
                  </div>
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFile(mediaFile.id)}
                    className="glass-button p-2 hover:bg-red-500 hover:bg-opacity-20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
