import { LocationData, RightsCard, CommunicationScript } from './types';

// Location utilities
export const getCurrentLocation = (): Promise<LocationData> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  });
};

// Mock function to get state from coordinates
export const getStateFromCoordinates = async (lat: number, lng: number): Promise<string> => {
  // In a real app, this would call a geocoding API
  // For demo purposes, return a mock state based on coordinates
  if (lat > 40 && lat < 45 && lng > -125 && lng < -120) return 'California';
  if (lat > 25 && lat < 30 && lng > -100 && lng < -95) return 'Texas';
  if (lat > 40 && lat < 42 && lng > -75 && lng < -73) return 'New York';
  return 'Unknown';
};

// Generate mock rights card content
export const generateRightsCard = async (
  userId: string,
  location: LocationData,
  language: 'en' | 'es'
): Promise<RightsCard> => {
  const state = await getStateFromCoordinates(location.latitude, location.longitude);
  
  const englishContent = {
    title: 'Know Your Rights',
    sections: [
      {
        title: 'During a Traffic Stop',
        content: 'You have the right to remain silent. You must provide your driver\'s license, registration, and proof of insurance if requested.',
        priority: 'high' as const,
      },
      {
        title: 'If Questioned',
        content: 'You can ask "Am I free to leave?" If yes, you may leave. If no, you have the right to remain silent.',
        priority: 'high' as const,
      },
      {
        title: 'Search Rights',
        content: 'Police need a warrant or your consent to search your vehicle, unless they have probable cause.',
        priority: 'medium' as const,
      },
    ],
    scripts: [
      {
        situation: 'Traffic Stop',
        english: 'I am exercising my right to remain silent. I do not consent to any searches.',
        spanish: 'Estoy ejerciendo mi derecho a permanecer en silencio. No consiento ninguna búsqueda.',
      },
      {
        situation: 'Questioning',
        english: 'Am I free to leave? I would like to speak with an attorney.',
        spanish: '¿Soy libre de irme? Me gustaría hablar con un abogado.',
      },
    ],
  };

  const spanishContent = {
    title: 'Conozca Sus Derechos',
    sections: [
      {
        title: 'Durante una Parada de Tráfico',
        content: 'Tiene derecho a permanecer en silencio. Debe proporcionar su licencia de conducir, registro y prueba de seguro si se lo solicitan.',
        priority: 'high' as const,
      },
      {
        title: 'Si es Interrogado',
        content: 'Puede preguntar "¿Soy libre de irme?" Si es sí, puede irse. Si es no, tiene derecho a permanecer en silencio.',
        priority: 'high' as const,
      },
      {
        title: 'Derechos de Búsqueda',
        content: 'La policía necesita una orden judicial o su consentimiento para registrar su vehículo, a menos que tengan causa probable.',
        priority: 'medium' as const,
      },
    ],
    scripts: englishContent.scripts, // Scripts include both languages
  };

  return {
    cardId: `card_${Date.now()}`,
    userId,
    locationContext: { state, city: location.city },
    language,
    content: language === 'en' ? englishContent : spanishContent,
    generatedAt: new Date(),
  };
};

// Format date for display
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

// Format location for display
export const formatLocation = (location: LocationData): string => {
  if (location.address) return location.address;
  if (location.city && location.state) return `${location.city}, ${location.state}`;
  if (location.state) return location.state;
  return `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
};

// Validate incident report
export const validateIncidentReport = (report: any): string[] => {
  const errors: string[] = [];
  
  if (!report.incidentDescription || report.incidentDescription.trim().length < 10) {
    errors.push('Incident description must be at least 10 characters long');
  }
  
  if (!report.location) {
    errors.push('Location is required');
  }
  
  return errors;
};

// Generate unique ID
export const generateId = (prefix: string = ''): string => {
  return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Mock payment processing
export const processPayment = async (amount: number, description: string): Promise<boolean> => {
  // In a real app, this would integrate with Base/Coinbase payment processing
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate 90% success rate
      resolve(Math.random() > 0.1);
    }, 2000);
  });
};
