'use client';

import { useState, useEffect, useCallback } from 'react';
import { storage } from '@/lib/storage';

// Custom hook for localStorage with React state synchronization
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Get from local storage by key
      const item = storage.get<T>(key);
      // Parse stored json or if none return initialValue
      return item !== null ? item : initialValue;
    } catch (error) {
      // If error also return initialValue
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Save state
      setStoredValue(valueToStore);
      // Save to local storage
      storage.set(key, valueToStore);
    } catch (error) {
      // A more advanced implementation would handle the error case
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  // Function to remove the item from localStorage
  const removeValue = useCallback(() => {
    try {
      storage.remove(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}

// Hook for user preferences
export function useUserPreferences() {
  return useLocalStorage('kyr_user_preferences', {
    language: 'en' as 'en' | 'es',
    locationPermission: false,
    notificationsEnabled: true,
    theme: 'auto' as 'light' | 'dark' | 'auto',
    autoSaveIncidents: true,
    shareAnalytics: false,
  });
}

// Hook for app state
export function useAppState() {
  return useLocalStorage('kyr_app_state', {
    lastActiveView: 'home',
    lastLocationUpdate: '',
    onboardingCompleted: false,
    firstLaunch: true,
    lastSyncTimestamp: '',
  });
}

// Hook for incident reports
export function useIncidentReports() {
  const [reports, setReports] = useLocalStorage('kyr_incident_reports', []);
  
  const addReport = useCallback((report: any) => {
    setReports((prev: any[]) => [...prev, report]);
  }, [setReports]);
  
  const updateReport = useCallback((reportId: string, updates: any) => {
    setReports((prev: any[]) => 
      prev.map(report => 
        report.reportId === reportId ? { ...report, ...updates } : report
      )
    );
  }, [setReports]);
  
  const deleteReport = useCallback((reportId: string) => {
    setReports((prev: any[]) => prev.filter(report => report.reportId !== reportId));
  }, [setReports]);
  
  return {
    reports,
    addReport,
    updateReport,
    deleteReport,
    setReports,
  };
}

// Hook for rights cards
export function useRightsCards() {
  const [cards, setCards] = useLocalStorage('kyr_rights_cards', []);
  
  const addCard = useCallback((card: any) => {
    setCards((prev: any[]) => [...prev, card]);
  }, [setCards]);
  
  const deleteCard = useCallback((cardId: string) => {
    setCards((prev: any[]) => prev.filter(card => card.cardId !== cardId));
  }, [setCards]);
  
  return {
    cards,
    addCard,
    deleteCard,
    setCards,
  };
}

// Hook for user profile
export function useUserProfile() {
  const [profile, setProfile] = useLocalStorage('kyr_user_profile', null);
  
  const updateProfile = useCallback((updates: any) => {
    setProfile((prev: any) => prev ? { ...prev, ...updates } : updates);
  }, [setProfile]);
  
  const clearProfile = useCallback(() => {
    setProfile(null);
  }, [setProfile]);
  
  return {
    profile,
    setProfile,
    updateProfile,
    clearProfile,
  };
}

// Hook for storage size monitoring
export function useStorageSize() {
  const [size, setSize] = useState(0);
  
  useEffect(() => {
    const calculateSize = () => {
      if (typeof window === 'undefined') return 0;
      
      let total = 0;
      const keys = ['kyr_user_profile', 'kyr_incident_reports', 'kyr_rights_cards', 'kyr_user_preferences', 'kyr_app_state'];
      
      keys.forEach(key => {
        const item = localStorage.getItem(key);
        if (item) {
          total += item.length;
        }
      });
      
      return total;
    };
    
    setSize(calculateSize());
    
    // Update size when storage changes
    const handleStorageChange = () => {
      setSize(calculateSize());
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  return {
    size,
    sizeInKB: Math.round(size / 1024),
    sizeInMB: Math.round(size / (1024 * 1024)),
  };
}
