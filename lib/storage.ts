import { User, IncidentReport, RightsCard } from './types';

// Storage keys
const STORAGE_KEYS = {
  USER_PROFILE: 'kyr_user_profile',
  INCIDENT_REPORTS: 'kyr_incident_reports',
  RIGHTS_CARDS: 'kyr_rights_cards',
  USER_PREFERENCES: 'kyr_user_preferences',
  APP_STATE: 'kyr_app_state',
} as const;

// Storage interface
export interface StorageInterface {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
  clear(): void;
}

// Browser localStorage implementation
class BrowserStorage implements StorageInterface {
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }

  clear(): void {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
}

// Memory storage fallback (for SSR or when localStorage is unavailable)
class MemoryStorage implements StorageInterface {
  private storage = new Map<string, any>();

  get<T>(key: string): T | null {
    return this.storage.get(key) || null;
  }

  set<T>(key: string, value: T): void {
    this.storage.set(key, value);
  }

  remove(key: string): void {
    this.storage.delete(key);
  }

  clear(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      this.storage.delete(key);
    });
  }
}

// Storage instance
const createStorage = (): StorageInterface => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return new BrowserStorage();
  }
  return new MemoryStorage();
};

export const storage = createStorage();

// User profile management
export const userStorage = {
  getProfile(): User | null {
    return storage.get<User>(STORAGE_KEYS.USER_PROFILE);
  },

  setProfile(user: User): void {
    storage.set(STORAGE_KEYS.USER_PROFILE, user);
  },

  updateProfile(updates: Partial<User>): User | null {
    const currentUser = this.getProfile();
    if (!currentUser) return null;
    
    const updatedUser = { ...currentUser, ...updates };
    this.setProfile(updatedUser);
    return updatedUser;
  },

  clearProfile(): void {
    storage.remove(STORAGE_KEYS.USER_PROFILE);
  },
};

// Incident reports management
export const incidentStorage = {
  getReports(): IncidentReport[] {
    return storage.get<IncidentReport[]>(STORAGE_KEYS.INCIDENT_REPORTS) || [];
  },

  addReport(report: IncidentReport): void {
    const reports = this.getReports();
    reports.push(report);
    storage.set(STORAGE_KEYS.INCIDENT_REPORTS, reports);
  },

  updateReport(reportId: string, updates: Partial<IncidentReport>): IncidentReport | null {
    const reports = this.getReports();
    const index = reports.findIndex(r => r.reportId === reportId);
    
    if (index === -1) return null;
    
    reports[index] = { ...reports[index], ...updates };
    storage.set(STORAGE_KEYS.INCIDENT_REPORTS, reports);
    return reports[index];
  },

  deleteReport(reportId: string): boolean {
    const reports = this.getReports();
    const filteredReports = reports.filter(r => r.reportId !== reportId);
    
    if (filteredReports.length === reports.length) return false;
    
    storage.set(STORAGE_KEYS.INCIDENT_REPORTS, filteredReports);
    return true;
  },

  getReportsByUserId(userId: string): IncidentReport[] {
    return this.getReports().filter(r => r.userId === userId);
  },

  clearReports(): void {
    storage.remove(STORAGE_KEYS.INCIDENT_REPORTS);
  },
};

// Rights cards management
export const rightsCardStorage = {
  getCards(): RightsCard[] {
    return storage.get<RightsCard[]>(STORAGE_KEYS.RIGHTS_CARDS) || [];
  },

  addCard(card: RightsCard): void {
    const cards = this.getCards();
    cards.push(card);
    storage.set(STORAGE_KEYS.RIGHTS_CARDS, cards);
  },

  getCardsByUserId(userId: string): RightsCard[] {
    return this.getCards().filter(c => c.userId === userId);
  },

  deleteCard(cardId: string): boolean {
    const cards = this.getCards();
    const filteredCards = cards.filter(c => c.cardId !== cardId);
    
    if (filteredCards.length === cards.length) return false;
    
    storage.set(STORAGE_KEYS.RIGHTS_CARDS, filteredCards);
    return true;
  },

  clearCards(): void {
    storage.remove(STORAGE_KEYS.RIGHTS_CARDS);
  },
};

// User preferences management
export interface UserPreferences {
  language: 'en' | 'es';
  locationPermission: boolean;
  notificationsEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
  autoSaveIncidents: boolean;
  shareAnalytics: boolean;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  language: 'en',
  locationPermission: false,
  notificationsEnabled: true,
  theme: 'auto',
  autoSaveIncidents: true,
  shareAnalytics: false,
};

export const preferencesStorage = {
  getPreferences(): UserPreferences {
    const stored = storage.get<UserPreferences>(STORAGE_KEYS.USER_PREFERENCES);
    return { ...DEFAULT_PREFERENCES, ...stored };
  },

  setPreferences(preferences: Partial<UserPreferences>): void {
    const current = this.getPreferences();
    const updated = { ...current, ...preferences };
    storage.set(STORAGE_KEYS.USER_PREFERENCES, updated);
  },

  resetPreferences(): void {
    storage.set(STORAGE_KEYS.USER_PREFERENCES, DEFAULT_PREFERENCES);
  },
};

// App state management
export interface AppState {
  lastActiveView: string;
  lastLocationUpdate: string;
  onboardingCompleted: boolean;
  firstLaunch: boolean;
  lastSyncTimestamp: string;
}

const DEFAULT_APP_STATE: AppState = {
  lastActiveView: 'home',
  lastLocationUpdate: '',
  onboardingCompleted: false,
  firstLaunch: true,
  lastSyncTimestamp: '',
};

export const appStateStorage = {
  getState(): AppState {
    const stored = storage.get<AppState>(STORAGE_KEYS.APP_STATE);
    return { ...DEFAULT_APP_STATE, ...stored };
  },

  setState(state: Partial<AppState>): void {
    const current = this.getState();
    const updated = { ...current, ...state };
    storage.set(STORAGE_KEYS.APP_STATE, updated);
  },

  resetState(): void {
    storage.set(STORAGE_KEYS.APP_STATE, DEFAULT_APP_STATE);
  },
};

// Data export/import utilities
export const dataManager = {
  exportAllData(): string {
    const data = {
      userProfile: userStorage.getProfile(),
      incidentReports: incidentStorage.getReports(),
      rightsCards: rightsCardStorage.getCards(),
      preferences: preferencesStorage.getPreferences(),
      appState: appStateStorage.getState(),
      exportTimestamp: new Date().toISOString(),
    };
    
    return JSON.stringify(data, null, 2);
  },

  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.userProfile) userStorage.setProfile(data.userProfile);
      if (data.incidentReports) storage.set(STORAGE_KEYS.INCIDENT_REPORTS, data.incidentReports);
      if (data.rightsCards) storage.set(STORAGE_KEYS.RIGHTS_CARDS, data.rightsCards);
      if (data.preferences) storage.set(STORAGE_KEYS.USER_PREFERENCES, data.preferences);
      if (data.appState) storage.set(STORAGE_KEYS.APP_STATE, data.appState);
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  },

  clearAllData(): void {
    storage.clear();
  },

  getStorageSize(): number {
    if (typeof window === 'undefined') return 0;
    
    let total = 0;
    Object.values(STORAGE_KEYS).forEach(key => {
      const item = localStorage.getItem(key);
      if (item) {
        total += item.length;
      }
    });
    return total;
  },
};
