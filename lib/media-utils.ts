// Media file types and validation
export interface MediaFile {
  id: string;
  file: File;
  type: 'image' | 'audio' | 'video';
  url: string;
  thumbnail?: string;
  size: number;
  duration?: number; // for audio/video files
  timestamp: Date;
}

export interface MediaUploadOptions {
  maxFileSize: number; // in bytes
  allowedTypes: string[];
  maxFiles: number;
  compressionQuality?: number; // 0-1 for images
}

// Default media upload options
export const DEFAULT_MEDIA_OPTIONS: MediaUploadOptions = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'audio/mp3',
    'audio/wav',
    'audio/m4a',
    'video/mp4',
    'video/webm',
  ],
  maxFiles: 5,
  compressionQuality: 0.8,
};

// Media validation utilities
export const MediaValidation = {
  validateFile(file: File, options: MediaUploadOptions = DEFAULT_MEDIA_OPTIONS): string | null {
    // Check file size
    if (file.size > options.maxFileSize) {
      const maxSizeMB = Math.round(options.maxFileSize / (1024 * 1024));
      return `File size exceeds ${maxSizeMB}MB limit`;
    }

    // Check file type
    if (!options.allowedTypes.includes(file.type)) {
      return `File type ${file.type} is not supported`;
    }

    return null; // Valid file
  },

  getFileType(file: File): 'image' | 'audio' | 'video' | 'unknown' {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('audio/')) return 'audio';
    if (file.type.startsWith('video/')) return 'video';
    return 'unknown';
  },

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },
};

// Image compression utility
export const ImageCompression = {
  async compressImage(file: File, quality: number = 0.8): Promise<File> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Calculate new dimensions (max 1920x1080)
        const maxWidth = 1920;
        const maxHeight = 1080;
        let { width, height } = img;

        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx?.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: file.type,
                lastModified: Date.now(),
              });
              resolve(compressedFile);
            } else {
              reject(new Error('Failed to compress image'));
            }
          },
          file.type,
          quality
        );
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = URL.createObjectURL(file);
    });
  },

  async generateThumbnail(file: File, size: number = 150): Promise<string> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        canvas.width = size;
        canvas.height = size;

        // Calculate crop dimensions for square thumbnail
        const minDimension = Math.min(img.width, img.height);
        const x = (img.width - minDimension) / 2;
        const y = (img.height - minDimension) / 2;

        ctx?.drawImage(img, x, y, minDimension, minDimension, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };

      img.onerror = () => reject(new Error('Failed to generate thumbnail'));
      img.src = URL.createObjectURL(file);
    });
  },
};

// Audio utilities
export const AudioUtils = {
  async getAudioDuration(file: File): Promise<number> {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      
      audio.onloadedmetadata = () => {
        resolve(audio.duration);
      };
      
      audio.onerror = () => reject(new Error('Failed to load audio'));
      audio.src = URL.createObjectURL(file);
    });
  },

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  },
};

// Media processing service
export class MediaProcessor {
  private processedFiles: Map<string, MediaFile> = new Map();

  async processFile(file: File, options: MediaUploadOptions = DEFAULT_MEDIA_OPTIONS): Promise<MediaFile> {
    // Validate file
    const validationError = MediaValidation.validateFile(file, options);
    if (validationError) {
      throw new Error(validationError);
    }

    const fileType = MediaValidation.getFileType(file);
    const mediaFile: MediaFile = {
      id: `media_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      file,
      type: fileType,
      url: URL.createObjectURL(file),
      size: file.size,
      timestamp: new Date(),
    };

    try {
      // Process based on file type
      switch (fileType) {
        case 'image':
          // Compress image if needed
          if (file.size > 2 * 1024 * 1024) { // 2MB threshold
            const compressedFile = await ImageCompression.compressImage(file, options.compressionQuality);
            mediaFile.file = compressedFile;
            mediaFile.url = URL.createObjectURL(compressedFile);
            mediaFile.size = compressedFile.size;
          }
          
          // Generate thumbnail
          mediaFile.thumbnail = await ImageCompression.generateThumbnail(mediaFile.file);
          break;

        case 'audio':
          // Get audio duration
          mediaFile.duration = await AudioUtils.getAudioDuration(file);
          break;

        case 'video':
          // For video files, we could extract thumbnail and duration
          // This would require additional video processing libraries
          break;
      }

      this.processedFiles.set(mediaFile.id, mediaFile);
      return mediaFile;
    } catch (error) {
      // Clean up object URL on error
      URL.revokeObjectURL(mediaFile.url);
      throw error;
    }
  }

  async processMultipleFiles(files: File[], options: MediaUploadOptions = DEFAULT_MEDIA_OPTIONS): Promise<MediaFile[]> {
    if (files.length > options.maxFiles) {
      throw new Error(`Cannot upload more than ${options.maxFiles} files`);
    }

    const processedFiles: MediaFile[] = [];
    const errors: string[] = [];

    for (const file of files) {
      try {
        const mediaFile = await this.processFile(file, options);
        processedFiles.push(mediaFile);
      } catch (error) {
        errors.push(`${file.name}: ${error instanceof Error ? error.message : 'Processing failed'}`);
      }
    }

    if (errors.length > 0 && processedFiles.length === 0) {
      throw new Error(`All files failed to process:\n${errors.join('\n')}`);
    }

    return processedFiles;
  }

  getProcessedFile(id: string): MediaFile | undefined {
    return this.processedFiles.get(id);
  }

  removeProcessedFile(id: string): boolean {
    const mediaFile = this.processedFiles.get(id);
    if (mediaFile) {
      // Clean up object URLs
      URL.revokeObjectURL(mediaFile.url);
      if (mediaFile.thumbnail) {
        URL.revokeObjectURL(mediaFile.thumbnail);
      }
      this.processedFiles.delete(id);
      return true;
    }
    return false;
  }

  clearAllProcessedFiles(): void {
    this.processedFiles.forEach(mediaFile => {
      URL.revokeObjectURL(mediaFile.url);
      if (mediaFile.thumbnail) {
        URL.revokeObjectURL(mediaFile.thumbnail);
      }
    });
    this.processedFiles.clear();
  }

  getAllProcessedFiles(): MediaFile[] {
    return Array.from(this.processedFiles.values());
  }
}

// Global media processor instance
export const mediaProcessor = new MediaProcessor();

// Storage utilities for media files
export const MediaStorage = {
  // Convert media file to base64 for storage
  async fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  // Convert base64 back to file
  base64ToFile(base64: string, filename: string, mimeType: string): File {
    const byteCharacters = atob(base64.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new File([byteArray], filename, { type: mimeType });
  },

  // Prepare media files for storage (convert to serializable format)
  async prepareForStorage(mediaFiles: MediaFile[]): Promise<any[]> {
    const storageData = [];
    
    for (const mediaFile of mediaFiles) {
      const base64Data = await this.fileToBase64(mediaFile.file);
      storageData.push({
        id: mediaFile.id,
        type: mediaFile.type,
        size: mediaFile.size,
        duration: mediaFile.duration,
        timestamp: mediaFile.timestamp.toISOString(),
        filename: mediaFile.file.name,
        mimeType: mediaFile.file.type,
        data: base64Data,
        thumbnail: mediaFile.thumbnail,
      });
    }
    
    return storageData;
  },

  // Restore media files from storage
  restoreFromStorage(storageData: any[]): MediaFile[] {
    return storageData.map(item => {
      const file = this.base64ToFile(item.data, item.filename, item.mimeType);
      return {
        id: item.id,
        file,
        type: item.type,
        url: URL.createObjectURL(file),
        thumbnail: item.thumbnail,
        size: item.size,
        duration: item.duration,
        timestamp: new Date(item.timestamp),
      };
    });
  },
};
