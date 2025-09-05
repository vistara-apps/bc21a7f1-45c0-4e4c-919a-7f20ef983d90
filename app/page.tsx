'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/AppShell';
import { FeatureCard } from '@/components/FeatureCard';
import { RightsCardDisplay } from '@/components/RightsCardDisplay';
import { IncidentForm } from '@/components/IncidentForm';
import { ScriptSelector } from '@/components/ScriptSelector';
import { CallToActionButton } from '@/components/CallToActionButton';
import { LawLibrary } from '@/components/LawLibrary';
import { 
  Shield, 
  FileText, 
  BookOpen, 
  MessageSquare, 
  MapPin,
  Star,
  Users,
  TrendingUp
} from 'lucide-react';
import { 
  generateRightsCard, 
  generateId 
} from '@/lib/utils';
import { locationService } from '@/lib/geocoding';
import { usePayments } from '@/lib/payments';
import { RightsCard, IncidentReport, CommunicationScript } from '@/lib/types';
import { PRICING } from '@/lib/constants';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const { processPayment } = usePayments();
  const [currentView, setCurrentView] = useState<'home' | 'rights-card' | 'incident-form' | 'scripts' | 'law-library'>('home');
  const [rightsCard, setRightsCard] = useState<RightsCard | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'es'>('en');
  const [userLocation, setUserLocation] = useState<any>(null);

  // Mock communication scripts
  const mockScripts: CommunicationScript[] = [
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
    {
      situation: 'Search Request',
      english: 'I do not consent to this search. I am exercising my Fourth Amendment rights.',
      spanish: 'No consiento esta búsqueda. Estoy ejerciendo mis derechos de la Cuarta Enmienda.',
    },
  ];

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleGenerateRightsCard = async () => {
    setIsLoading(true);
    try {
      // Get current location
      const location = await locationService.getCurrentLocation();
      setUserLocation(location);
      
      // Process payment
      const paymentResult = await processPayment({
        amount: PRICING.rightsCard,
        currency: 'USD',
        description: 'Rights Card Generation',
        metadata: { feature: 'rights_card', location: location.state }
      });
      
      if (!paymentResult.success) {
        throw new Error(paymentResult.error || 'Payment failed');
      }
      
      // Generate rights card
      const card = await generateRightsCard('user_123', location, selectedLanguage);
      setRightsCard(card);
      setCurrentView('rights-card');
    } catch (error) {
      console.error('Failed to generate rights card:', error);
      alert('Failed to generate rights card. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleIncidentSubmit = async (report: Partial<IncidentReport>) => {
    try {
      // In a real app, this would save to a database
      console.log('Incident report saved:', report);
      alert('Incident report saved successfully!');
      setCurrentView('home');
    } catch (error) {
      console.error('Failed to save incident report:', error);
      throw error;
    }
  };

  const renderHomeView = () => (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-8">
        <div className="animate-float">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="w-10 h-10 text-white" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">
          Know Your Rights
          <span className="block text-2xl text-gradient">Rights Now</span>
        </h1>
        
        <p className="text-white text-opacity-80 text-lg leading-relaxed max-w-md mx-auto">
          Your pocket rights guide and incident reporter. Get instant access to location-specific legal information.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="metric-card text-center">
          <div className="flex items-center justify-center mb-2">
            <Users className="w-5 h-5 text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-white">10K+</div>
          <div className="text-xs text-white text-opacity-70">Users Protected</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="flex items-center justify-center mb-2">
            <Star className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="text-2xl font-bold text-white">4.9</div>
          <div className="text-xs text-white text-opacity-70">App Rating</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="flex items-center justify-center mb-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-white">50</div>
          <div className="text-xs text-white text-opacity-70">States Covered</div>
        </div>
      </div>

      {/* Main Features */}
      <div className="space-y-4">
        <FeatureCard
          title="Get My Rights Card"
          description="Generate a personalized, location-specific rights guide with essential information for your area."
          icon={<Shield className="w-6 h-6 text-white" />}
          onClick={handleGenerateRightsCard}
          variant="primary"
          price="1.00"
        />
        
        <FeatureCard
          title="Document Incident"
          description="Quickly record details of any interaction with law enforcement for your personal records."
          icon={<FileText className="w-6 h-6 text-white" />}
          onClick={() => setCurrentView('incident-form')}
          variant="accent"
        />
        
        <FeatureCard
          title="Communication Scripts"
          description="Access pre-written, bilingual phrases to communicate clearly and effectively."
          icon={<MessageSquare className="w-6 h-6 text-white" />}
          onClick={() => setCurrentView('scripts')}
        />
        
        <FeatureCard
          title="State Law Library"
          description="Browse easy-to-understand explanations of relevant laws in your state."
          icon={<BookOpen className="w-6 h-6 text-white" />}
          onClick={() => setCurrentView('law-library')}
        />
      </div>

      {/* Location Status */}
      {userLocation && (
        <div className="glass-card p-4 flex items-center space-x-3">
          <MapPin className="w-5 h-5 text-green-400" />
          <div>
            <div className="text-white font-medium">Location Detected</div>
            <div className="text-white text-opacity-70 text-sm">
              {userLocation.state || 'Unknown State'}
            </div>
          </div>
        </div>
      )}

      {/* Quick Action */}
      <CallToActionButton
        onClick={handleGenerateRightsCard}
        loading={isLoading}
        price="1.00"
        className="mt-8"
      >
        <Shield className="w-5 h-5" />
        <span>Generate Rights Card Now</span>
      </CallToActionButton>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'rights-card':
        return rightsCard ? (
          <div className="space-y-6">
            <button
              onClick={() => setCurrentView('home')}
              className="glass-button mb-4"
            >
              ← Back to Home
            </button>
            <RightsCardDisplay card={rightsCard} />
          </div>
        ) : null;
        
      case 'incident-form':
        return (
          <div className="space-y-6">
            <button
              onClick={() => setCurrentView('home')}
              className="glass-button mb-4"
            >
              ← Back to Home
            </button>
            <IncidentForm onSubmit={handleIncidentSubmit} variant="withMedia" />
          </div>
        );
        
      case 'scripts':
        return (
          <div className="space-y-6">
            <button
              onClick={() => setCurrentView('home')}
              className="glass-button mb-4"
            >
              ← Back to Home
            </button>
            <ScriptSelector
              scripts={mockScripts}
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
              variant="multiLang"
            />
          </div>
        );
        
      case 'law-library':
        return (
          <LawLibrary
            userState={userLocation?.state}
            onBack={() => setCurrentView('home')}
          />
        );
        
      default:
        return renderHomeView();
    }
  };

  return (
    <AppShell variant="glass">
      {renderContent()}
    </AppShell>
  );
}
