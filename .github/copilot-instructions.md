<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# A Light Unto My Path - Bible PWA

This is a Progressive Web App for reading the Bible with a warm, golden "A Light Unto My Path" theme.

## Project Guidelines

- **Theme**: Use warm, golden colors (golden, amber, warm tones) throughout the UI
- **API**: Integrate with API.Bible (api.scripture.api.bible) for scripture content
- **Framework**: Vite + Vanilla JavaScript + Tailwind CSS
- **Design**: Focus on readability, accessibility, and spiritual aesthetics
- **PWA**: Maintain offline functionality and installability

## Code Patterns

- Use Tailwind utility classes for styling
- Follow ES6 module patterns
- Implement proper error handling for API calls
- Cache API responses when appropriate
- Use semantic HTML for accessibility
- Maintain responsive design principles

## Color Palette

Primary colors to use:

- Golden: #d97706, #f59e0b, #fbbf24
- Amber: #fef3c7, #fde68a, #fcd34d
- Warm backgrounds: #fef7f0, #feecdc
- Text: #78350f, #92400e (dark warm tones)

## API Integration

- Base URL: https://api.scripture.api.bible/v1
- Require API key for all requests
- Handle rate limiting gracefully
- Provide clear error messages for failed requests
- Cache translation and book data locally
