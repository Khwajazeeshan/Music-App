# Spotify Clone

A feature-rich, responsive web-based music player inspired by Spotify's design and functionality. This project demonstrates a modern frontend implementation using vanilla JavaScript to manage audio playback, dynamic content loading, and user interactions.

![Spotify Clone](svgs/spotify.svg)

## 🚀 Features

### 🎵 Audio Playback
- **Full Control**: Play, pause, skip to next/previous tracks.
- **Seek Bar**: Interactive progress bar to jump to any part of the song.
- **Volume Management**: Adjust volume levels and mute/unmute toggle.
- **Time Display**: Real-time current time and total duration updates.

### 📂 Library & Content
- **Dynamic Album Loading**: Automatically fetches and displays albums from the `songs/` directory.
- **Playlist Management**: View and play songs from selected albums.
- **Song Information**: Displays the currently playing track name and album.

### 💻 User Interface
- **Responsive Design**: Fully responsive layout that adapts to desktop and mobile screens.
- **Mobile Menu**: Hamburger menu for easy navigation on smaller devices.
- **Modern Aesthetics**: sleek dark mode design with hover effects and transitions.

### ⌨️ Keyboard Shortcuts
Control the player without using your mouse:
- **Space / K**: Play/Pause
- **N**: Next Song
- **P**: Previous Song
- **M**: Mute/Unmute
- **Arrow Right**: Seek Forward (+5s)
- **Arrow Left**: Seek Backward (-5s)
- **Arrow Up**: Volume Up
- **Arrow Down**: Volume Down

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and layout.
- **CSS3**: Custom styling, Flexbox/Grid layouts, and responsive media queries.
- **JavaScript (ES6+)**: 
  - Audio API for playback control.
  - Async/Await for fetching song data.
  - DOM manipulation for dynamic UI updates.

## ⚙️ Installation & Usage

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Spotify-Clone
   ```

2. **Run the Application**
   Because this project uses the `fetch` API to load local files, you need to run it through a local web server to avoid CORS policies.
   
   - **Using VS Code Live Server**:
     - Install the "Live Server" extension.
     - Right-click `index.html` and select "Open with Live Server".
   
   - **Using Python**:
     ```bash
     # Python 3.x
     python -m http.server 8000
     ```
     Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
Spotify-Clone/
├── songs/              # Music files organized by album folders
├── svgs/               # Icons and graphics
├── index.html          # Main application structure
├── style.css           # Global styles and responsive design
├── script.js           # Core application logic
├── ARCHITECTURE.md     # Detailed code architecture documentation
└── README.md           # Project documentation
```

## 📝 License

This project is created for educational purposes.

---
*Note: This project is a clone and is not affiliated with Spotify AB.*
