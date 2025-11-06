# 3x3 Rubik's Cube Solver (Interactive 3D)

A fully interactive 3D Rubik's Cube web application with one-click solving capabilities. Features real-time manipulation, move history tracking, and automated solution playback using the Kociemba two-phase algorithm.

![Rubik's Cube Demo](https://img.shields.io/badge/Status-Working-brightgreen)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Web](https://img.shields.io/badge/Web-HTML5%2FCSS3-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **🎮 Interactive 3D Visualization**: Fully manipulable 3D cube with smooth animations
- **🧩 One-Click Solving**: Built-in Kociemba two-phase algorithm solver
- **📝 Move History**: Complete tracking of all moves and scrambles
- **⚡ Solution Playback**: Step-by-step animated solution demonstration
- **🎯 WCA Notation**: Standard World Cube Association move notation support
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **🌐 Offline Capable**: Runs entirely in your browser without internet connection
- **⌨️ Keyboard Support**: Use keyboard shortcuts for quick cube manipulation

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/cucdengjunli/rubiks-cube-solver-3d.git
   cd rubiks-cube-solver-3d
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Run the development server**
   ```bash
   # Using Python
   python3 -m http.server 5500

   # Or using Node.js
   npx serve .

   # Or for live reload (recommended)
   npm install -g live-server
   live-server
   ```

5. **Open your browser**
   Navigate to `http://localhost:5500`

## 🎮 How to Use

### Basic Controls
- **Scramble**: Randomize the cube with a competition-style scramble
- **Reset**: Return the cube to solved state
- **Solve**: Generate optimal solution using Kociemba algorithm
- **Play Solution**: Automatically execute the solution step by step
- **Clear Solution**: Remove the current solution

### Manual Moves
Click any of the move buttons to manipulate the cube:
- **R, U, F, L, D, B**: Basic face rotations
- **R', U', F', L', D', B'**: Counter-clockwise rotations
- **R2, U2, F2, L2, D2, B2**: Double rotations

### Keyboard Shortcuts
The application supports standard WCA notation via keyboard:
- Press `R`, `U`, `F`, `L`, `D`, `B` for clockwise rotations
- Hold `Shift` + key for counter-clockwise rotations
- Press `key` + `2` for double rotations

### 3D Interaction
- **Drag to rotate**: Click and drag to rotate the cube view
- **Scroll to zoom**: Use mouse wheel to zoom in/out
- **Touch support**: Works with touch gestures on mobile devices

## 🔧 Technical Details

### Algorithm
- **Solver**: Kociemba two-phase algorithm
- **Guaranteed Solution**: ≤20 moves (Half Turn Metric)
- **Performance**: Instant solving for valid positions

### Architecture
- **Frontend**: Vanilla JavaScript (ES6+)
- **3D Rendering**: cubing.js library
- **Build Tool**: ESBuild for fast bundling
- **No External Dependencies**: Runs completely offline

### File Structure
```
rubiks-cube-solver-3d/
├── index.html          # Main application
├── src/
│   └── app.js         # Core application logic
├── dist/
│   └── app.js         # Built application
├── package.json       # Dependencies and scripts
└── README.md          # This file
```

## 🎯 Move Notation

The application uses standard WCA (World Cube Association) notation:

| Move | Description |
|------|-------------|
| R, U, F, L, D, B | Clockwise 90° rotation |
| R', U', F', L', D', B' | Counter-clockwise 90° rotation |
| R2, U2, F2, L2, D2, B2 | 180° rotation |

Where:
- **R**: Right face
- **U**: Up face
- **F**: Front face
- **L**: Left face
- **D**: Down face
- **B**: Back face

## 🌟 Features in Detail

### Solver Algorithm
The Kociemba two-phase algorithm is implemented to find optimal solutions:
- **Phase 1**: Solve cube into a state where all edges are oriented correctly
- **Phase 2**: Solve the rest of the cube using only specific moves
- **Optimality**: Guarantees solutions within God's Number (≤20 moves)

### Move History
Track your solving progress:
- **History Display**: Shows all executed moves in sequence
- **Solution Display**: Shows the generated solution
- **Clear History**: Reset tracking at any time

### Solution Playback
Learn solving techniques:
- **Step-by-Step**: Watch each move being performed
- **Adjustable Speed**: 250ms delay between moves
- **Visual Learning**: Perfect for understanding solving patterns

## 🎨 Customization

### Styling
The application uses CSS custom properties for easy theming:
```css
:root {
  --primary-color: #0d6efd;
  --background: #0f1220;
  --panel: #151a2d;
  --text: #e6e8ee;
}
```

### Configuration
Key settings in `src/app.js`:
- Move timing intervals
- Solver parameters
- UI interaction settings

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Setup
```bash
# Clone the repository
git clone https://github.com/cucdengjunli/rubiks-cube-solver-3d.git

# Install dependencies
npm install

# Start development with live reload
npm install -g live-server
live-server

# Make changes to src/app.js
# Rebuild with: npm run build
```

## 📝 Todo

- [ ] Add timer functionality
- [ ] Implement custom scramble patterns
- [ ] Add solve statistics tracking
- [ ] Support for other cube sizes (4x4, 5x5)
- [ ] Add solving tutorial mode
- [ ] Implement blindfolded solving mode

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **[cubing.js](https://github.com/cubing/cubing.js)** - Amazing Rubik's Cube library
- **[Kociemba Algorithm](https://kociemba.org/)** - Revolutionary two-phase solving algorithm
- **[ESBuild](https://esbuild.github.io/)** - Fast JavaScript bundler

## 📞 Contact

If you have any questions or suggestions, feel free to:
- Create an [Issue](https://github.com/cucdengjunli/rubiks-cube-solver-3d/issues)
- Start a [Discussion](https://github.com/cucdengjunli/rubiks-cube-solver-3d/discussions)

---

⭐ **Star this repository if you find it helpful!**