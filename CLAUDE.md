# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a 3x3 Rubik's Cube web application with interactive 3D visualization and one-click solving capabilities. The application uses the cubing.js library for 3D cube rendering and implements a Kociemba two-phase algorithm solver that runs entirely client-side.

## Build Commands

```bash
# Build the application
npm run build

# Install dependencies
npm install

# The project uses ESBuild for bundling
# Source file: src/app.js
# Output file: dist/app.js
```

## Architecture

### Core Components

- **index.html**: Main application entry point with UI layout
- **src/app.js**: Application logic containing:
  - 3D cube interaction via cubing.js
  - Move execution and history tracking
  - Kociemba solver integration
  - UI event handling

### Key Dependencies

- **cubing**: Comprehensive Rubik's Cube library providing:
  - `twisty`: 3D cube visualization component
  - `alg`: Algorithm notation parsing
  - `scramble`: Random state generation
  - `solver`: Kociemba two-phase algorithm implementation
- **esbuild**: Fast JavaScript bundler
- **kociemba**: Alternative Kociemba solver implementation

### Application Flow

1. **Initialization**: App waits for `twisty-player` custom element to load
2. **State Management**: Tracks move history (`historyAlg`) and current solution (`solutionStr`)
3. **Move Execution**: All moves are appended to both history and applied to the 3D cube
4. **Solving**: Uses current state to generate solution via Kociemba algorithm
5. **Solution Playback**: Animates solution moves with 250ms intervals

### UI Structure

- **Viewer Section**: Contains the 3D twisty player with full control panel
- **Control Panel**: Three main groups:
  - Basic controls (scramble/reset)
  - Individual move buttons (R/U/F/L/D/B with primes and 2s)
  - Solver interface with history/solution display

### Technical Notes

- Uses ES modules with bundling via esbuild
- Keyboard shortcuts available through cubing.js built-in controls (R, U, F, etc.)
- Solution algorithm guarantees ≤20 moves (HTM - Half Turn Metric)
- Application runs completely offline without external dependencies
- Initial state is automatically scrambled on load

## File Structure

```
/
├── index.html          # Main HTML with embedded CSS
├── src/
│   └── app.js         # Application logic
├── dist/
│   └── app.js         # Built bundle (generated)
├── package.json       # Dependencies and build scripts
└── node_modules/      # Dependencies
```

## Development Notes

- The build process creates `dist/app.js` which is referenced in index.html
- No external CDN dependencies - all functionality is bundled locally
- The twisty player supports both programmatic control and direct user interaction
- Move notation follows standard WCA (World Cube Association) format