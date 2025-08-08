# A Light Unto My Path 🕯️

A beautiful Progressive Web App (PWA) for reading the Bible, themed "A Light Unto My Path" with warm, golden colors.

## Features

- **PWA Support**: Install and use offline
- **Bible Translations**: Choose from multiple Bible translations via API.Bible
- **Flexible Navigation**:
  - Browse by book/chapter/verse dropdowns
  - Quick reference with direct input
- **Beautiful Design**: Warm golden theme with Tailwind CSS
- **Responsive**: Works on all devices
- **API Integration**: Powered by API.Bible for accurate scripture text

## Setup

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Get API Key**:

   - Visit [scripture.api.bible](https://scripture.api.bible)
   - Sign up for a free API key
   - Enter the key in the app when prompted

3. **Development**:

   ```bash
   npm run dev
   ```

4. **Build for Production**:

   ```bash
   npm run build
   ```

5. **Preview Production Build**:
   ```bash
   npm run preview
   ```

## Usage

1. **Setup**: Enter your API.Bible key when first opening the app
2. **Select Translation**: Choose your preferred Bible translation
3. **Navigate Scripture**: Use either:
   - **Dropdowns**: Select book → chapter → verse (optional)
   - **Quick Input**: Type book name and chapter/verse numbers
4. **Read**: Click "Read Scripture" to display the passage

## Technology Stack

- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Vanilla JavaScript**: Pure JS for optimal performance
- **PWA**: Service worker and manifest for offline capability
- **API.Bible**: Scripture text and metadata

## Color Theme

The app uses warm, golden colors to reflect the "light" theme:

- Primary: Golden amber tones (#d97706, #f59e0b)
- Background: Soft cream gradients
- Text: Warm browns and deep golds

## PWA Features

- **Installable**: Add to home screen on mobile/desktop
- **Offline Ready**: Service worker caches resources
- **Responsive Icons**: Optimized for all screen sizes
- **Theme Integration**: Matches system preferences

## API Integration

Uses the API.Bible service for:

- Bible translation listings
- Book/chapter/verse metadata
- Scripture text retrieval
- Multi-language support

## Browser Support

Modern browsers supporting:

- ES6 modules
- Service Workers
- Web App Manifest
- CSS Grid/Flexbox
