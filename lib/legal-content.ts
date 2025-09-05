import { MOCK_LEGAL_CONTENT } from './constants';

export interface LegalContent {
  id: string;
  title: string;
  content: string;
  category: 'traffic' | 'search' | 'arrest' | 'general';
  state: string;
  priority: 'high' | 'medium' | 'low';
  lastUpdated: Date;
  tags: string[];
}

export interface LegalCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// Legal content categories
export const LEGAL_CATEGORIES: LegalCategory[] = [
  {
    id: 'traffic',
    name: 'Traffic Stops',
    description: 'Your rights during traffic stops and vehicle searches',
    icon: '🚗',
  },
  {
    id: 'search',
    name: 'Search Rights',
    description: 'Fourth Amendment protections and search procedures',
    icon: '🔍',
  },
  {
    id: 'arrest',
    name: 'Arrest Procedures',
    description: 'Miranda rights and arrest procedures',
    icon: '⚖️',
  },
  {
    id: 'general',
    name: 'General Rights',
    description: 'Constitutional rights and general legal information',
    icon: '📜',
  },
];

// Expanded legal content database
export const LEGAL_CONTENT_DATABASE: LegalContent[] = [
  // California
  {
    id: 'ca_traffic_001',
    title: 'California Traffic Stop Requirements',
    content: MOCK_LEGAL_CONTENT.California.trafficStops + ' Additionally, California Vehicle Code Section 12951 requires you to present your license immediately upon request. You are not required to exit your vehicle unless the officer has reasonable suspicion of a crime.',
    category: 'traffic',
    state: 'California',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['traffic stop', 'license', 'vehicle code'],
  },
  {
    id: 'ca_search_001',
    title: 'California Vehicle Search Laws',
    content: MOCK_LEGAL_CONTENT.California.searchRights + ' California follows the "automobile exception" which allows searches without a warrant if there is probable cause to believe the vehicle contains evidence of a crime.',
    category: 'search',
    state: 'California',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['search', 'fourth amendment', 'probable cause'],
  },
  {
    id: 'ca_arrest_001',
    title: 'California Arrest Rights',
    content: MOCK_LEGAL_CONTENT.California.arrestRights + ' In California, you must be informed of your charges within 48 hours of arrest (excluding weekends and holidays).',
    category: 'arrest',
    state: 'California',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['arrest', 'miranda rights', 'charges'],
  },
  
  // Texas
  {
    id: 'tx_traffic_001',
    title: 'Texas Traffic Stop Procedures',
    content: MOCK_LEGAL_CONTENT.Texas.trafficStops + ' Texas Transportation Code Section 521.025 requires drivers to display their license upon demand. Passengers are not required to provide identification unless they are suspected of a crime.',
    category: 'traffic',
    state: 'Texas',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['traffic stop', 'identification', 'passengers'],
  },
  {
    id: 'tx_search_001',
    title: 'Texas Search and Seizure Laws',
    content: MOCK_LEGAL_CONTENT.Texas.searchRights + ' Texas follows federal Fourth Amendment standards. However, Texas Penal Code allows for searches incident to arrest and inventory searches of impounded vehicles.',
    category: 'search',
    state: 'Texas',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['search', 'seizure', 'inventory search'],
  },
  {
    id: 'tx_arrest_001',
    title: 'Texas Arrest Procedures',
    content: MOCK_LEGAL_CONTENT.Texas.arrestRights + ' Texas Code of Criminal Procedure Article 15.17 requires that arrested persons be taken before a magistrate without unnecessary delay, typically within 48 hours.',
    category: 'arrest',
    state: 'Texas',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['arrest', 'magistrate', 'delay'],
  },
  
  // New York
  {
    id: 'ny_traffic_001',
    title: 'New York Traffic Stop Laws',
    content: MOCK_LEGAL_CONTENT['New York'].trafficStops + ' New York Vehicle and Traffic Law Section 509 requires immediate presentation of license and registration. Officers may order drivers out of vehicles for safety reasons.',
    category: 'traffic',
    state: 'New York',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['traffic stop', 'safety', 'vehicle exit'],
  },
  {
    id: 'ny_search_001',
    title: 'New York Search Protections',
    content: MOCK_LEGAL_CONTENT['New York'].searchRights + ' New York has additional state constitutional protections under Article I, Section 12, which may provide greater protection than federal law in some circumstances.',
    category: 'search',
    state: 'New York',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['search', 'state constitution', 'protections'],
  },
  {
    id: 'ny_arrest_001',
    title: 'New York Arrest Rights',
    content: MOCK_LEGAL_CONTENT['New York'].arrestRights + ' New York Criminal Procedure Law Section 140.20 requires that arrested persons be brought before a local criminal court without unnecessary delay.',
    category: 'arrest',
    state: 'New York',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['arrest', 'criminal court', 'procedure'],
  },
  
  // General/Federal
  {
    id: 'federal_general_001',
    title: 'Fourth Amendment Protections',
    content: 'The Fourth Amendment to the U.S. Constitution protects against unreasonable searches and seizures. This means police generally need a warrant, probable cause, or your consent to search you, your belongings, or your property.',
    category: 'general',
    state: 'Federal',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['fourth amendment', 'constitution', 'warrant'],
  },
  {
    id: 'federal_general_002',
    title: 'Fifth Amendment Rights',
    content: 'The Fifth Amendment protects your right to remain silent and not incriminate yourself. You can invoke this right at any time during police questioning, and police must stop questioning you if you clearly invoke your right to remain silent.',
    category: 'general',
    state: 'Federal',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['fifth amendment', 'silence', 'self-incrimination'],
  },
  {
    id: 'federal_general_003',
    title: 'Sixth Amendment Right to Counsel',
    content: 'The Sixth Amendment guarantees your right to an attorney. If you cannot afford one, the court must appoint one for you. You can request an attorney at any time during questioning or legal proceedings.',
    category: 'general',
    state: 'Federal',
    priority: 'high',
    lastUpdated: new Date('2024-01-15'),
    tags: ['sixth amendment', 'attorney', 'counsel'],
  },
];

// Search and filter functions
export const searchLegalContent = (
  query: string,
  state?: string,
  category?: string
): LegalContent[] => {
  let results = LEGAL_CONTENT_DATABASE;
  
  // Filter by state
  if (state && state !== 'Unknown') {
    results = results.filter(content => 
      content.state === state || content.state === 'Federal'
    );
  }
  
  // Filter by category
  if (category) {
    results = results.filter(content => content.category === category);
  }
  
  // Search by query
  if (query.trim()) {
    const searchTerm = query.toLowerCase();
    results = results.filter(content =>
      content.title.toLowerCase().includes(searchTerm) ||
      content.content.toLowerCase().includes(searchTerm) ||
      content.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }
  
  // Sort by priority and date
  return results.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;
    return b.lastUpdated.getTime() - a.lastUpdated.getTime();
  });
};

export const getLegalContentByState = (state: string): LegalContent[] => {
  return LEGAL_CONTENT_DATABASE.filter(content => 
    content.state === state || content.state === 'Federal'
  );
};

export const getLegalContentByCategory = (category: string): LegalContent[] => {
  return LEGAL_CONTENT_DATABASE.filter(content => content.category === category);
};

export const getFeaturedContent = (state?: string): LegalContent[] => {
  const content = state ? getLegalContentByState(state) : LEGAL_CONTENT_DATABASE;
  return content
    .filter(item => item.priority === 'high')
    .slice(0, 6);
};
