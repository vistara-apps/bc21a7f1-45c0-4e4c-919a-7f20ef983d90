// App configuration constants
export const APP_CONFIG = {
  name: 'KnowYourRights Now',
  tagline: 'Your pocket rights guide and incident reporter',
  version: '1.0.0',
  supportedLanguages: ['en', 'es'] as const,
  defaultLanguage: 'en' as const,
};

// Pricing configuration
export const PRICING = {
  rightsCard: 1.00, // $1.00 in USD
  detailedReport: 2.00, // $2.00 in USD
  currency: 'USD',
};

// Feature flags
export const FEATURES = {
  locationServices: true,
  incidentReporting: true,
  bilingualSupport: true,
  mediaAttachments: true,
  socialSharing: true,
  offlineMode: false, // Future feature
};

// Legal disclaimers
export const DISCLAIMERS = {
  en: {
    general: 'This app provides general legal information and is not a substitute for professional legal advice. Laws vary by jurisdiction.',
    emergency: 'In case of emergency, call 911 immediately.',
    privacy: 'Your location data is used only to provide relevant legal information and is not stored permanently.',
  },
  es: {
    general: 'Esta aplicación proporciona información legal general y no sustituye el asesoramiento legal profesional. Las leyes varían según la jurisdicción.',
    emergency: 'En caso de emergencia, llame al 911 inmediatamente.',
    privacy: 'Sus datos de ubicación se utilizan solo para proporcionar información legal relevante y no se almacenan permanentemente.',
  },
};

// Mock legal content by state
export const MOCK_LEGAL_CONTENT = {
  California: {
    trafficStops: 'In California, you must provide your driver\'s license, vehicle registration, and proof of insurance when requested during a traffic stop.',
    searchRights: 'California follows the Fourth Amendment - police need probable cause, a warrant, or your consent to search your vehicle.',
    arrestRights: 'You have the right to remain silent and the right to an attorney. You must be read your Miranda rights if interrogated while in custody.',
  },
  Texas: {
    trafficStops: 'Texas law requires you to provide identification when lawfully detained. You must show your driver\'s license during traffic stops.',
    searchRights: 'In Texas, police can search your vehicle if they have probable cause or if you consent to the search.',
    arrestRights: 'You have the right to remain silent and request an attorney. Miranda rights must be read before custodial interrogation.',
  },
  'New York': {
    trafficStops: 'New York requires you to provide your driver\'s license, registration, and insurance during traffic stops.',
    searchRights: 'New York follows federal Fourth Amendment protections regarding vehicle searches.',
    arrestRights: 'You have the right to remain silent and to have an attorney present during questioning.',
  },
  Unknown: {
    trafficStops: 'Generally, you must provide identification when lawfully requested during traffic stops.',
    searchRights: 'Under the Fourth Amendment, police typically need probable cause, a warrant, or consent to search your vehicle.',
    arrestRights: 'You have the constitutional right to remain silent and to have an attorney present.',
  },
};

// Emergency contacts
export const EMERGENCY_CONTACTS = {
  police: '911',
  legalAid: {
    national: '1-800-LEGAL-AID',
    aclu: '1-800-775-ACLU',
  },
};

// App navigation
export const NAVIGATION = {
  home: '/',
  rightsCard: '/rights-card',
  incidentReport: '/incident-report',
  lawLibrary: '/law-library',
  scripts: '/scripts',
  profile: '/profile',
};
