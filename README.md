# KnowYourRights Now - Base Mini App

Your pocket rights guide and incident reporter built as a Base Mini App for the Farcaster ecosystem.

## Features

- **On-Demand Rights Cards**: Generate location-specific, multilingual rights guides
- **Incident Documentation**: Record and save interaction details with law enforcement
- **Bilingual Communication Scripts**: Pre-written phrases in English and Spanish
- **State-Specific Law Library**: Easy-to-understand legal information
- **Micro-transaction Integration**: Pay-per-use model with Base blockchain

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Coinbase L2)
- **Wallet Integration**: OnchainKit + MiniKit
- **Styling**: Tailwind CSS with glass-morphism design
- **TypeScript**: Full type safety throughout
- **Location Services**: Web Geolocation API

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your OnchainKit API key
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit provider setup
│   └── globals.css        # Global styles with design system
├── components/            # Reusable UI components
│   ├── AppShell.tsx       # Main app container
│   ├── FeatureCard.tsx    # Feature display cards
│   ├── RightsCardDisplay.tsx  # Rights card viewer
│   ├── IncidentForm.tsx   # Incident reporting form
│   └── ScriptSelector.tsx # Communication scripts
├── lib/                   # Utilities and types
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Helper functions
│   └── constants.ts      # App configuration
└── public/               # Static assets
```

## Key Components

### AppShell
Main application container with glass-morphism design, header navigation, and responsive layout.

### RightsCardDisplay
Displays generated rights cards with location-specific legal information, communication scripts, and sharing capabilities.

### IncidentForm
Form for documenting interactions with law enforcement, including location capture, officer details, and incident description.

### ScriptSelector
Bilingual communication scripts with text-to-speech, copy functionality, and language switching.

## Data Models

### User
- `userId`: Unique identifier
- `walletAddress`: Base wallet address
- `preferredLanguage`: 'en' | 'es'
- `lastLocation`: GPS coordinates and location data

### IncidentReport
- `reportId`: Unique report identifier
- `timestamp`: When the incident occurred
- `location`: GPS coordinates and address
- `officerDetails`: Badge number, department, vehicle
- `incidentDescription`: Detailed description
- `mediaAttachments`: Photos/videos (future feature)

### RightsCard
- `cardId`: Unique card identifier
- `locationContext`: State and city information
- `language`: Content language
- `content`: Rights sections and communication scripts
- `generatedAt`: Creation timestamp

## Design System

The app uses a cohesive design system with:

- **Colors**: Purple-to-pink gradient background with glass-morphism cards
- **Typography**: Inter font with clear hierarchy
- **Spacing**: Consistent 8px grid system
- **Components**: Reusable UI components with variants
- **Animations**: Smooth transitions and micro-interactions

## Base Mini App Integration

- **MiniKitProvider**: Handles wallet connection and Base chain integration
- **Location Services**: Uses device GPS for location-specific content
- **Micro-transactions**: Pay-per-use model for rights card generation
- **Social Integration**: Built for Farcaster Frame ecosystem

## Legal Disclaimer

This app provides general legal information and is not a substitute for professional legal advice. Laws vary by jurisdiction. In case of emergency, call 911 immediately.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support or questions, please open an issue on GitHub or contact the development team.
