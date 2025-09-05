// User data model
export interface User {
  userId: string;
  walletAddress?: string;
  preferredLanguage: 'en' | 'es';
  lastLocation?: {
    latitude: number;
    longitude: number;
    state?: string;
    city?: string;
  };
}

// Incident Report data model
export interface IncidentReport {
  reportId: string;
  userId: string;
  timestamp: Date;
  location: {
    latitude: number;
    longitude: number;
    address?: string;
    state?: string;
    city?: string;
  };
  officerDetails?: {
    badgeNumber?: string;
    department?: string;
    vehicleNumber?: string;
  };
  incidentDescription: string;
  mediaAttachments?: string[];
  tags?: string[];
}

// Rights Card data model
export interface RightsCard {
  cardId: string;
  userId: string;
  locationContext: {
    state: string;
    city?: string;
  };
  language: 'en' | 'es';
  content: {
    title: string;
    sections: RightsSection[];
    scripts: CommunicationScript[];
  };
  generatedAt: Date;
}

export interface RightsSection {
  title: string;
  content: string;
  priority: 'high' | 'medium' | 'low';
}

export interface CommunicationScript {
  situation: string;
  english: string;
  spanish: string;
  notes?: string;
}

// Location data
export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  state?: string;
  city?: string;
  address?: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Component prop types
export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'accent';
}

export interface RightsCardDisplayProps {
  card: RightsCard;
  variant?: 'compact' | 'detailed';
}

export interface IncidentFormProps {
  onSubmit: (report: Partial<IncidentReport>) => void;
  variant?: 'basic' | 'withMedia';
}

export interface ScriptSelectorProps {
  scripts: CommunicationScript[];
  selectedLanguage: 'en' | 'es';
  onLanguageChange: (lang: 'en' | 'es') => void;
  variant?: 'singleLang' | 'multiLang';
}
