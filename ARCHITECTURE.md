# 📐 Spotify Clone - Code Architecture

## 🏗️ Application Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     SPOTIFY CLONE APP                        │
│                    (script.js - 700+ lines)                  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────────┐
        │         INITIALIZATION (init)            │
        │  - Set default volume (50%)              │
        │  - Initialize event listeners            │
        │  - Display all albums                    │
        │  - Load first album                      │
        └─────────────────────────────────────────┘
                              │
        ┌─────────────────────┴─────────────────────┐
        ▼                                           ▼
┌──────────────────┐                    ┌──────────────────┐
│  EVENT LISTENERS │                    │  STATE MANAGEMENT│
│  - Buttons       │                    │  - currentSong   │
│  - Keyboard      │                    │  - songs[]       │
│  - Audio events  │                    │  - currentFolder │
│  - Seek bar      │                    │  - isPlaying     │
│  - Volume        │                    │  - isMuted       │
└──────────────────┘                    └──────────────────┘
```

---

## 🔄 Application Flow

### 1. **Initialization Flow**
```
Page Load
    │
    ▼
DOMContentLoaded Event
    │
    ▼
init() Function
    │
    ├─► Set Initial Volume (50%)
    │
    ├─► Initialize Event Listeners
    │   ├─► Play/Pause Button
    │   ├─► Next/Previous Buttons
    │   ├─► Volume Controls
    │   ├─► Seek Bar
    │   ├─► Keyboard Shortcuts
    │   └─► Mobile Menu
    │
    ├─► Display Albums (displayAlbums)
    │   ├─► Fetch /songs/ directory
    │   ├─► Parse folder names
    │   ├─► Load info.json for each
    │   └─► Create album cards
    │
    └─► Load First Album
        ├─► Get songs from folder
        └─► Update playlist UI
```

### 2. **Album Selection Flow**
```
User Clicks Album Card
    │
    ▼
getSongs(folderName)
    │
    ├─► Fetch /songs/{folder}/ directory
    │
    ├─► Parse .mp3 and .m4a files
    │
    ├─► Store in songs[] array
    │
    └─► updatePlaylistUI()
        │
        ├─► Clear current playlist
        │
        ├─► Format song names
        │
        ├─► Create list items
        │
        └─► Add click listeners
            │
            ▼
        playSong(track, folder, index)
```

### 3. **Playback Flow**
```
playSong(track, folder, index)
    │
    ├─► Set currentSongIndex
    │
    ├─► Set currentFolder
    │
    ├─► Create song path
    │
    ├─► Set currentSong.src
    │
    ├─► currentSong.play()
    │
    ├─► Update isPlaying = true
    │
    ├─► updatePlayPauseButton()
    │   └─► Change icon to pause
    │
    ├─► updateSongInfo(track, folder)
    │   ├─► Show album cover
    │   ├─► Show song name
    │   └─► Show album name
    │
    └─► highlightCurrentSong(index)
        └─► Highlight in playlist
```

### 4. **Volume Control Flow**
```
Volume Slider Input
    │
    ▼
setVolume(value)
    │
    ├─► currentSong.volume = value
    │
    ├─► isMuted = false
    │
    └─► updateVolumeIcon(value)
        │
        ├─► if (volume === 0) → mute icon
        ├─► else if (volume < 0.5) → low volume icon
        └─► else → high volume icon

Mute Button Click
    │
    ▼
toggleMute()
    │
    ├─► if (isMuted)
    │   ├─► Restore previousVolume
    │   ├─► isMuted = false
    │   └─► Update slider
    │
    └─► else
        ├─► Save current volume
        ├─► Set volume to 0
        ├─► isMuted = true
        └─► Update icon
```

### 5. **Seek Bar Flow**
```
Audio Timeupdate Event (every ~250ms)
    │
    ▼
updateSeekBar()
    │
    ├─► Calculate percentage
    │   └─► (currentTime / duration) * 100
    │
    ├─► Move circle indicator
    │   └─► circle.style.left = percentage%
    │
    └─► Update time display
        └─► "MM:SS / MM:SS"

User Clicks Seek Bar
    │
    ▼
handleSeekBarClick(event)
    │
    ├─► Get click position
    │
    ├─► Calculate percentage
    │
    └─► Set currentSong.currentTime
        └─► Triggers timeupdate event
```

### 6. **Next/Previous Flow**
```
playNext()
    │
    ├─► Increment currentSongIndex
    │   └─► (index + 1) % songs.length
    │
    └─► playSong(songs[index], folder, index)

playPrevious()
    │
    ├─► Decrement currentSongIndex
    │   └─► (index - 1 + length) % length
    │
    └─► playSong(songs[index], folder, index)

Audio 'ended' Event
    │
    ▼
playNext()
    └─► Auto-play next song
```

---

## 🎯 Function Categories

### **Core Playback Functions**
```javascript
playSong(track, folder, index)     // Main playback function
togglePlayPause()                   // Play/pause toggle
playNext()                          // Next track
playPrevious()                      // Previous track
updatePlayPauseButton()             // UI update
```

### **Volume Functions**
```javascript
setVolume(value)                    // Set volume level
toggleMute()                        // Mute toggle
updateVolumeIcon(volume)            // Icon update
```

### **Seek Functions**
```javascript
updateSeekBar()                     // Progress update
handleSeekBarClick(e)               // Jump to position
seek(seconds)                       // Seek forward/backward
```

### **UI Update Functions**
```javascript
updateSongInfo(track, folder)       // Playbar info
updatePlaylistUI()                  // Sidebar playlist
highlightCurrentSong(index)         // Current song highlight
```

### **Data Fetching Functions**
```javascript
getSongs(folder)                    // Fetch songs from folder
displayAlbums()                     // Load and display albums
```

### **Utility Functions**
```javascript
secondsToMinutesSeconds(seconds)    // Time formatting
formatSongName(songName)            // Name cleaning
debounce(func, wait)                // Function throttling
```

### **Event Handlers**
```javascript
handleKeyboardShortcuts(e)          // Keyboard events
toggleMobileMenu()                  // Mobile menu
initializeEventListeners()          // Setup all listeners
```

---

## 📊 Data Flow Diagram

```
┌──────────────┐
│   User Input │
└──────┬───────┘
       │
       ├─► Click Album ──────────► getSongs() ──────► songs[]
       │                                │
       │                                ▼
       │                          updatePlaylistUI()
       │                                │
       │                                ▼
       ├─► Click Song ───────────► playSong() ──────► Audio API
       │                                │
       │                                ├─► updateSongInfo()
       │                                ├─► updatePlayPauseButton()
       │                                └─► highlightCurrentSong()
       │
       ├─► Click Play/Pause ─────► togglePlayPause() ─► Audio API
       │
       ├─► Click Next ───────────► playNext() ────────► playSong()
       │
       ├─► Click Previous ───────► playPrevious() ────► playSong()
       │
       ├─► Move Volume Slider ───► setVolume() ───────► Audio API
       │                                │
       │                                └─► updateVolumeIcon()
       │
       ├─► Click Mute ───────────► toggleMute() ──────► Audio API
       │
       ├─► Click Seek Bar ───────► handleSeekBarClick() ─► Audio API
       │
       └─► Press Keyboard ───────► handleKeyboardShortcuts()
                                        │
                                        └─► Calls appropriate function
```

---

## 🔐 State Management

### **Global State Variables**
```javascript
currentSong: Audio {
    src: "/songs/100/song.mp3",
    volume: 0.5,
    currentTime: 45.2,
    duration: 180.5,
    paused: false
}

songs: [
    "song1.mp3",
    "song2.mp3",
    "song3.mp3"
]

currentFolder: "100"

currentSongIndex: 1

isPlaying: true

isMuted: false

previousVolume: 0.5
```

### **State Transitions**
```
Initial State
    ↓
Album Loaded → songs[] populated
    ↓
Song Playing → isPlaying = true
    ↓
User Pauses → isPlaying = false
    ↓
User Mutes → isMuted = true, previousVolume stored
    ↓
User Unmutes → isMuted = false, volume restored
    ↓
Song Ends → Auto-play next, currentSongIndex++
```

---

## 🎨 UI Component Hierarchy

```
index.html
│
├─► Left Sidebar (.left-box)
│   │
│   ├─► Home Box (.home-box)
│   │   ├─► Logo
│   │   ├─► Home Link
│   │   └─► Search Link
│   │
│   └─► Library Box (.library-box)
│       ├─► Header (Playlist + Add button)
│       ├─► Song List (.song-list)
│       │   └─► Dynamic <li> items
│       └─► Footer (Links)
│
├─► Right Content (.right-box)
│   │
│   ├─► Navigation Bar (.nav)
│   │   ├─► Hamburger (mobile)
│   │   ├─► Arrow buttons
│   │   └─► Sign up/Log in
│   │
│   ├─► Main Container (.main-container)
│   │   ├─► Popular Albums heading
│   │   ├─► Artist Container (.artist-container)
│   │   │   └─► Dynamic album cards
│   │   ├─► About Section
│   │   └─► Footer
│   │
│   └─► Play Bar (.play-bar)
│       ├─► Song Info
│       ├─► Playback Controls
│       │   ├─► Previous button
│       │   ├─► Play/Pause button
│       │   └─► Next button
│       ├─► Volume Controls
│       │   ├─► Time display
│       │   ├─► Volume icon
│       │   └─► Volume slider
│       └─► Seek Bar
│           └─► Progress circle
```

---

## ⚡ Event Flow

### **Click Events**
```
Album Card Click
    └─► getSongs() → updatePlaylistUI() → playSong()

Playlist Song Click
    └─► playSong()

Play/Pause Button Click
    └─► togglePlayPause() → updatePlayPauseButton()

Next Button Click
    └─► playNext() → playSong()

Previous Button Click
    └─► playPrevious() → playSong()

Volume Icon Click
    └─► toggleMute() → updateVolumeIcon()

Seek Bar Click
    └─► handleSeekBarClick() → Audio.currentTime update
```

### **Input Events**
```
Volume Slider Input
    └─► setVolume() → updateVolumeIcon()
```

### **Keyboard Events**
```
Key Press
    └─► handleKeyboardShortcuts()
        ├─► Space/K → togglePlayPause()
        ├─► N → playNext()
        ├─► P → playPrevious()
        ├─► M → toggleMute()
        ├─► → → seek(5)
        ├─► ← → seek(-5)
        ├─► ↑ → setVolume(+0.1)
        └─► ↓ → setVolume(-0.1)
```

### **Audio Events**
```
timeupdate (every ~250ms)
    └─► updateSeekBar()

ended
    └─► playNext()

loadedmetadata
    └─► updateSeekBar()
```

---

## 🔧 Error Handling

```
Try-Catch Blocks:
    │
    ├─► getSongs()
    │   └─► Catch: Log error, return empty array
    │
    ├─► displayAlbums()
    │   └─► Catch: Log error, continue
    │
    └─► playSong()
        └─► Catch: Log error, update UI to paused state

Fallbacks:
    │
    ├─► Missing cover.jpg
    │   └─► onerror → Load default icon
    │
    ├─► Missing info.json
    │   └─► Use folder name as title
    │
    └─► Invalid time values
        └─► Return "00:00"
```

---

## 📈 Performance Optimizations

```
1. Debouncing
   └─► Prevents excessive function calls

2. Event Delegation
   └─► Single listener for multiple elements

3. Efficient DOM Updates
   └─► Batch updates, minimize reflows

4. Lazy Loading
   └─► Albums load on demand

5. Memory Management
   └─► Single Audio object reused
```

---

## 🎯 API Exposure

```javascript
window.spotifyClone = {
    // Playback
    playSong,
    togglePlayPause,
    playNext,
    playPrevious,
    
    // Volume
    setVolume,
    toggleMute,
    
    // Bonus
    shufflePlaylist,
    downloadCurrentSong,
    getSongs,
    
    // State
    currentSong
}
```

---

**This architecture ensures:**
- ✅ Modular, maintainable code
- ✅ Clear separation of concerns
- ✅ Efficient state management
- ✅ Robust error handling
- ✅ Optimal performance
- ✅ Easy debugging and testing

*Created for Spotify Clone Project*
