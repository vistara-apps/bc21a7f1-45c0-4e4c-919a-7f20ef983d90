import { LocationData } from './types';

// Geocoding service interface
export interface GeocodingService {
  reverseGeocode(lat: number, lng: number): Promise<LocationData>;
  geocode(address: string): Promise<LocationData[]>;
}

// Enhanced location data with additional fields
export interface EnhancedLocationData extends LocationData {
  country?: string;
  countryCode?: string;
  postalCode?: string;
  neighborhood?: string;
  county?: string;
  formattedAddress?: string;
  placeId?: string;
  confidence?: number;
}

// Mock geocoding service (replace with real service in production)
export class MockGeocodingService implements GeocodingService {
  private mockData: Record<string, EnhancedLocationData> = {
    // California coordinates
    '37.7749,-122.4194': {
      latitude: 37.7749,
      longitude: -122.4194,
      accuracy: 10,
      city: 'San Francisco',
      state: 'California',
      country: 'United States',
      countryCode: 'US',
      postalCode: '94102',
      neighborhood: 'Downtown',
      county: 'San Francisco County',
      formattedAddress: 'San Francisco, CA 94102, USA',
      confidence: 0.95,
    },
    // Texas coordinates
    '29.7604,-95.3698': {
      latitude: 29.7604,
      longitude: -95.3698,
      accuracy: 10,
      city: 'Houston',
      state: 'Texas',
      country: 'United States',
      countryCode: 'US',
      postalCode: '77002',
      neighborhood: 'Downtown',
      county: 'Harris County',
      formattedAddress: 'Houston, TX 77002, USA',
      confidence: 0.93,
    },
    // New York coordinates
    '40.7128,-74.0060': {
      latitude: 40.7128,
      longitude: -74.0060,
      accuracy: 10,
      city: 'New York',
      state: 'New York',
      country: 'United States',
      countryCode: 'US',
      postalCode: '10001',
      neighborhood: 'Manhattan',
      county: 'New York County',
      formattedAddress: 'New York, NY 10001, USA',
      confidence: 0.97,
    },
  };

  async reverseGeocode(lat: number, lng: number): Promise<LocationData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    // Find closest match in mock data
    const key = `${lat.toFixed(4)},${lng.toFixed(4)}`;
    let bestMatch = this.mockData[key];

    if (!bestMatch) {
      // Find approximate match based on distance
      let minDistance = Infinity;
      for (const [coordKey, data] of Object.entries(this.mockData)) {
        const [mockLat, mockLng] = coordKey.split(',').map(Number);
        const distance = Math.sqrt(
          Math.pow(lat - mockLat, 2) + Math.pow(lng - mockLng, 2)
        );
        
        if (distance < minDistance) {
          minDistance = distance;
          bestMatch = data;
        }
      }
    }

    if (bestMatch) {
      return {
        ...bestMatch,
        latitude: lat,
        longitude: lng,
      };
    }

    // Fallback for unknown locations
    return {
      latitude: lat,
      longitude: lng,
      accuracy: 100,
      state: this.getStateFromCoordinates(lat, lng),
      city: 'Unknown City',
      address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    };
  }

  async geocode(address: string): Promise<LocationData[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));

    const results: LocationData[] = [];
    const searchTerm = address.toLowerCase();

    // Search through mock data
    for (const data of Object.values(this.mockData)) {
      const enhanced = data as EnhancedLocationData;
      if (
        enhanced.city?.toLowerCase().includes(searchTerm) ||
        enhanced.state?.toLowerCase().includes(searchTerm) ||
        enhanced.formattedAddress?.toLowerCase().includes(searchTerm)
      ) {
        results.push(enhanced);
      }
    }

    return results;
  }

  private getStateFromCoordinates(lat: number, lng: number): string {
    // Simple state detection based on coordinates
    if (lat >= 32.5 && lat <= 42 && lng >= -124.4 && lng <= -114.1) return 'California';
    if (lat >= 25.8 && lat <= 36.5 && lng >= -106.6 && lng <= -93.5) return 'Texas';
    if (lat >= 40.5 && lat <= 45.0 && lng >= -79.8 && lng <= -71.8) return 'New York';
    if (lat >= 39.7 && lat <= 42.5 && lng >= -80.5 && lng <= -74.7) return 'Pennsylvania';
    if (lat >= 38.8 && lat <= 39.7 && lng >= -75.8 && lng <= -74.9) return 'Delaware';
    return 'Unknown';
  }
}

// Location cache for offline support
export class LocationCache {
  private cache = new Map<string, { data: LocationData; timestamp: number }>();
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

  private getCacheKey(lat: number, lng: number): string {
    return `${lat.toFixed(4)},${lng.toFixed(4)}`;
  }

  get(lat: number, lng: number): LocationData | null {
    const key = this.getCacheKey(lat, lng);
    const cached = this.cache.get(key);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }
    
    if (cached) {
      this.cache.delete(key); // Remove expired entry
    }
    
    return null;
  }

  set(lat: number, lng: number, data: LocationData): void {
    const key = this.getCacheKey(lat, lng);
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }

  // Load cache from localStorage
  loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('kyr_location_cache');
      if (stored) {
        const data = JSON.parse(stored);
        this.cache = new Map(data);
      }
    } catch (error) {
      console.error('Failed to load location cache:', error);
    }
  }

  // Save cache to localStorage
  saveToStorage(): void {
    try {
      const data = Array.from(this.cache.entries());
      localStorage.setItem('kyr_location_cache', JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save location cache:', error);
    }
  }
}

// Enhanced location service
export class LocationService {
  private geocodingService: GeocodingService;
  private cache: LocationCache;

  constructor(geocodingService?: GeocodingService) {
    this.geocodingService = geocodingService || new MockGeocodingService();
    this.cache = new LocationCache();
    this.cache.loadFromStorage();
  }

  // Get current location with enhanced data
  async getCurrentLocation(): Promise<EnhancedLocationData> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          
          try {
            // Check cache first
            const cached = this.cache.get(latitude, longitude);
            if (cached) {
              resolve(cached as EnhancedLocationData);
              return;
            }

            // Get enhanced location data
            const locationData = await this.geocodingService.reverseGeocode(latitude, longitude);
            const enhancedData: EnhancedLocationData = {
              ...locationData,
              accuracy,
            };

            // Cache the result
            this.cache.set(latitude, longitude, enhancedData);
            this.cache.saveToStorage();

            resolve(enhancedData);
          } catch (error) {
            // Fallback to basic location data
            resolve({
              latitude,
              longitude,
              accuracy,
              state: 'Unknown',
              city: 'Unknown',
            });
          }
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 300000, // 5 minutes
        }
      );
    });
  }

  // Search for locations by address
  async searchLocations(query: string): Promise<LocationData[]> {
    try {
      return await this.geocodingService.geocode(query);
    } catch (error) {
      console.error('Geocoding search failed:', error);
      return [];
    }
  }

  // Get location from coordinates
  async getLocationFromCoordinates(lat: number, lng: number): Promise<LocationData> {
    // Check cache first
    const cached = this.cache.get(lat, lng);
    if (cached) {
      return cached;
    }

    try {
      const locationData = await this.geocodingService.reverseGeocode(lat, lng);
      
      // Cache the result
      this.cache.set(lat, lng, locationData);
      this.cache.saveToStorage();
      
      return locationData;
    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      
      // Return basic location data as fallback
      return {
        latitude: lat,
        longitude: lng,
        accuracy: 1000,
        state: 'Unknown',
        city: 'Unknown',
      };
    }
  }

  // Calculate distance between two points (in kilometers)
  calculateDistance(
    lat1: number, 
    lng1: number, 
    lat2: number, 
    lng2: number
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  // Format location for display
  formatLocation(location: LocationData): string {
    if (location.address) return location.address;
    
    const parts = [];
    if (location.city) parts.push(location.city);
    if (location.state) parts.push(location.state);
    
    if (parts.length > 0) {
      return parts.join(', ');
    }
    
    return `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
  }

  // Check if location services are available
  isLocationAvailable(): boolean {
    return 'geolocation' in navigator;
  }

  // Clear location cache
  clearCache(): void {
    this.cache.clear();
    this.cache.saveToStorage();
  }
}

// Global location service instance
export const locationService = new LocationService();

// Location utilities
export const LocationUtils = {
  // Validate coordinates
  isValidCoordinates(lat: number, lng: number): boolean {
    return (
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180 &&
      !isNaN(lat) && !isNaN(lng)
    );
  },

  // Format coordinates for display
  formatCoordinates(lat: number, lng: number, precision: number = 4): string {
    return `${lat.toFixed(precision)}, ${lng.toFixed(precision)}`;
  },

  // Get location accuracy description
  getAccuracyDescription(accuracy: number): string {
    if (accuracy <= 10) return 'Very High';
    if (accuracy <= 50) return 'High';
    if (accuracy <= 100) return 'Medium';
    if (accuracy <= 500) return 'Low';
    return 'Very Low';
  },

  // Check if two locations are approximately the same
  isSameLocation(
    loc1: { lat: number; lng: number },
    loc2: { lat: number; lng: number },
    toleranceKm: number = 0.1
  ): boolean {
    const distance = locationService.calculateDistance(
      loc1.lat, loc1.lng, loc2.lat, loc2.lng
    );
    return distance <= toleranceKm;
  },
};
