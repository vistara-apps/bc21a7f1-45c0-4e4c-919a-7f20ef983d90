'use client';

import { useState } from 'react';
import { IncidentReport } from '@/lib/types';
import { getCurrentLocation, generateId, validateIncidentReport } from '@/lib/utils';
import { MapPin, Clock, Camera, Save, AlertCircle } from 'lucide-react';
import { MediaUpload } from './MediaUpload';
import { MediaFile, MediaStorage } from '@/lib/media-utils';

interface IncidentFormProps {
  onSubmit: (report: Partial<IncidentReport>) => void;
  variant?: 'basic' | 'withMedia';
}

export function IncidentForm({ onSubmit, variant = 'basic' }: IncidentFormProps) {
  const [formData, setFormData] = useState({
    incidentDescription: '',
    officerBadgeNumber: '',
    officerDepartment: '',
    vehicleNumber: '',
    tags: [] as string[],
  });
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  
  const [location, setLocation] = useState<any>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGetLocation = async () => {
    setIsLoadingLocation(true);
    try {
      const currentLocation = await getCurrentLocation();
      setLocation(currentLocation);
    } catch (error) {
      console.error('Failed to get location:', error);
      setErrors(['Failed to get current location. Please try again.']);
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    
    if (!location) {
      setErrors(['Location is required. Please get your current location.']);
      return;
    }

    // Prepare media attachments for storage
    let mediaAttachments: string[] = [];
    if (variant === 'withMedia' && mediaFiles.length > 0) {
      try {
        const storageData = await MediaStorage.prepareForStorage(mediaFiles);
        mediaAttachments = storageData.map(item => item.id);
        // In a real app, you would upload these to a server or cloud storage
        // For now, we'll store them in localStorage as base64
        localStorage.setItem(`incident_media_${generateId()}`, JSON.stringify(storageData));
      } catch (error) {
        console.error('Failed to process media files:', error);
      }
    }

    const report: Partial<IncidentReport> = {
      reportId: generateId('incident_'),
      timestamp: new Date(),
      location: {
        latitude: location.latitude,
        longitude: location.longitude,
        state: location.state,
        city: location.city,
      },
      incidentDescription: formData.incidentDescription,
      officerDetails: {
        badgeNumber: formData.officerBadgeNumber || undefined,
        department: formData.officerDepartment || undefined,
        vehicleNumber: formData.vehicleNumber || undefined,
      },
      tags: formData.tags,
      mediaAttachments,
    };

    const validationErrors = validateIncidentReport(report);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(report);
    } catch (error) {
      setErrors(['Failed to save incident report. Please try again.']);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-red-400 to-red-500 rounded-lg">
          <AlertCircle className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Document Incident</h2>
          <p className="text-sm text-white text-opacity-70">Record details for your records</p>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="bg-red-500 bg-opacity-20 border border-red-400 border-opacity-50 rounded-lg p-4 mb-6">
          <ul className="text-red-200 text-sm space-y-1">
            {errors.map((error, index) => (
              <li key={index}>• {error}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location Section */}
        <div>
          <label className="block text-white font-medium mb-2">Location</label>
          {!location ? (
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={isLoadingLocation}
              className="glass-button w-full flex items-center justify-center space-x-2 py-3"
            >
              <MapPin className="w-4 h-4" />
              <span>{isLoadingLocation ? 'Getting Location...' : 'Get Current Location'}</span>
            </button>
          ) : (
            <div className="bg-white bg-opacity-10 rounded-lg p-3 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="text-white text-sm">
                Location captured: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </span>
            </div>
          )}
        </div>

        {/* Incident Description */}
        <div>
          <label htmlFor="description" className="block text-white font-medium mb-2">
            Incident Description *
          </label>
          <textarea
            id="description"
            value={formData.incidentDescription}
            onChange={(e) => setFormData({ ...formData, incidentDescription: e.target.value })}
            placeholder="Describe what happened in detail..."
            rows={4}
            className="input-field w-full resize-none"
            required
          />
        </div>

        {/* Officer Details */}
        <div className="space-y-4">
          <h3 className="text-white font-medium">Officer Details (Optional)</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="badgeNumber" className="block text-white text-sm mb-1">
                Badge Number
              </label>
              <input
                id="badgeNumber"
                type="text"
                value={formData.officerBadgeNumber}
                onChange={(e) => setFormData({ ...formData, officerBadgeNumber: e.target.value })}
                placeholder="Badge #"
                className="input-field w-full"
              />
            </div>
            
            <div>
              <label htmlFor="department" className="block text-white text-sm mb-1">
                Department
              </label>
              <input
                id="department"
                type="text"
                value={formData.officerDepartment}
                onChange={(e) => setFormData({ ...formData, officerDepartment: e.target.value })}
                placeholder="Police Department"
                className="input-field w-full"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="vehicleNumber" className="block text-white text-sm mb-1">
              Vehicle Number
            </label>
            <input
              id="vehicleNumber"
              type="text"
              value={formData.vehicleNumber}
              onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
              placeholder="Vehicle/Unit #"
              className="input-field w-full"
            />
          </div>
        </div>

        {/* Media Attachments (if variant supports it) */}
        {variant === 'withMedia' && (
          <div>
            <label className="block text-white font-medium mb-2">Media Attachments</label>
            <MediaUpload
              onFilesChange={setMediaFiles}
              maxFiles={5}
              disabled={isSubmitting}
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !location}
          className="primary-button w-full flex items-center justify-center space-x-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-4 h-4" />
          <span>{isSubmitting ? 'Saving Report...' : 'Save Incident Report'}</span>
        </button>
      </form>

      {/* Timestamp Display */}
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-white text-opacity-60 text-sm">
          <Clock className="w-4 h-4" />
          <span>Current time: {new Date().toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
