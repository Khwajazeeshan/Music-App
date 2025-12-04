// ============================================
// SPOTIFY CLONE - MAIN JAVASCRIPT
// ============================================

// Global Variables
let currentSong = new Audio();
let songs = [];
let currentFolder = "";
let currentSongIndex = 0;

// ============================================
// ALBUM CONFIGURATION
// ============================================
// Add your album folders here
const albums = [
    { folder: "100", title: "Album 100", description: "Music Collection" },
    { folder: "102", title: "Album 102", description: "Music Collection" },
    { folder: "103", title: "Album 103", description: "Music Collection" },
    { folder: "104", title: "Album 104", description: "Music Collection" },
    { folder: "105", title: "Album 105", description: "Music Collection" },
    { folder: "106", title: "Album 106", description: "Music Collection" },
    { folder: "107", title: "Album 107", description: "Music Collection" },
    { folder: "108", title: "Album 108", description: "Music Collection" }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Converts seconds to MM:SS format
 */
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
}

/**
 * Formats song name by removing file extension and cleaning up
 */
function formatSongName(songName) {
    return songName
        .replace(/\.(mp3|MP3)$/i, '')
        .replace(/_/g, ' ')
        .replace(/\(MP3_160K\)/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// ============================================
// SONG LOADING FUNCTIONS
// ============================================

/**
 * Fetches all songs from a specific folder
 */
async function getSongs(folder) {
    currentFolder = folder;
    const songList = [];

    try {
        // Try to fetch directory listing
        const response = await fetch(`songs/${folder}/`);
        const text = await response.text();

        const div = document.createElement("div");
        div.innerHTML = text;
        const anchors = div.getElementsByTagName("a");

        for (let anchor of anchors) {
            const href = anchor.href;
            if (href.endsWith(".mp3") || href.endsWith(".MP3")) {
                // Extract just the filename
                const parts = href.split('/');
                const songNameEncoded = parts[parts.length - 1];
                const songNameDecoded = decodeURIComponent(songNameEncoded);

                if (songNameEncoded && !songNameEncoded.includes("cover")) {
                    songList.push({
                        name: songNameDecoded,
                        path: `songs/${folder}/${songNameEncoded}`,
                        folder: folder
                    });
                }
            }
        }
    } catch (error) {
        console.error("Error fetching songs:", error);
    }

    songs = songList;

    if (songList.length > 0) {
        displaySongsInPlaylist(songList, folder);
        console.log(`✅ Loaded ${songList.length} songs from ${folder}`);
    } else {
        console.warn(`⚠️ No songs found in ${folder}`);
    }

    return songList;
}

/**
 * Displays songs in the sidebar playlist
 */
function displaySongsInPlaylist(songList, folder) {
    const songListUL = document.querySelector(".song-list ul");
    if (!songListUL) return;

    songListUL.innerHTML = "";

    songList.forEach((song, index) => {
        const li = document.createElement("li");
        li.classList.add("cursor");

        li.innerHTML = `
            <div class="list flex">
                <div class="song-list-img">
                    <img class="invert" src="svgs/music.svg" alt="music">
                </div>
                <div class="boxWidth">
                    ${formatSongName(song.name)}
                </div>
            </div>
            <div class="song-list-img">
                <img class="invert pics-btn" src="svgs/play.svg" alt="play">
            </div>
        `;

        // Add click event to play song
        li.addEventListener("click", () => {
            playSong(song.name, folder, index);
        });

        songListUL.appendChild(li);
    });
}

// ============================================
// ALBUM DISPLAY FUNCTIONS
// ============================================

/**
 * Displays all available albums
 */
function displayAlbums() {
    const artistContainer = document.querySelector(".artist-container");
    if (!artistContainer) return;

    artistContainer.innerHTML = "";

    albums.forEach(albumInfo => {
        const { folder, title, description } = albumInfo;

        // Create artist/album card
        const artistDiv = document.createElement("div");
        artistDiv.classList.add("artist", "cursor");
        artistDiv.dataset.folder = folder;

        artistDiv.innerHTML = `
            <div class="image-container">
                <img src="songs/${folder}/cover.jpg" 
                     onerror="this.src='svgs/spotify.svg'" 
                     alt="${title}">
                <img class="play-button cursor" src="svgs/play.svg" alt="play">
            </div>
            <h3>${title}</h3>
            <p>${description}</p>
        `;

        // Add click event to load album songs
        artistDiv.addEventListener("click", async () => {
            console.log(`📀 Loading album: ${folder}`);
            await getSongs(folder);
            if (songs.length > 0) {
                playSong(songs[0].name, folder, 0);
            }
        });

        artistContainer.appendChild(artistDiv);
    });

    console.log(`✅ Displayed ${albums.length} albums`);
}

// ============================================
// PLAYBACK FUNCTIONS
// ============================================

/**
 * Plays a specific song
 */
function playSong(track, folder = currentFolder, index = 0) {
    currentSongIndex = index;
    currentFolder = folder;

    // Get the song path - use from songs array if available
    let songPath;
    let songName;

    if (typeof index === 'number' && songs[index]) {
        // Use the path from the songs array (already properly formatted)
        songPath = songs[index].path;
        songName = songs[index].name;
    } else {
        // Fallback: construct the path (for direct calls)
        songPath = `songs/${folder}/${track}`;
        songName = track;
    }

    currentSong.src = songPath;

    currentSong.play()
        .then(() => {
            const playButton = document.getElementById("play");
            if (playButton) {
                playButton.src = "svgs/pause.svg";
            }

            // Update song info display
            updateSongInfo(songName, folder);
            console.log(`▶️ Playing: ${formatSongName(songName)}`);
        })
        .catch(error => {
            console.error("Error playing song:", error);
            console.error("Attempted path:", songPath);
        });
}

/**
 * Updates the song information display in the playbar
 */
function updateSongInfo(track, folder) {
    const songInfo = document.querySelector(".song-info");
    if (!songInfo) return;

    const formattedName = formatSongName(track);

    songInfo.innerHTML = `
        <div style="font-size: 14px; font-weight: bold; color: white; margin-bottom: 4px;">
            ${formattedName}
        </div>
        <div style="font-size: 12px; color: #adabab;">
            Album: ${folder}
        </div>
    `;
}

/**
 * Plays the next song in the playlist
 */
function playNext() {
    if (songs.length === 0) return;

    currentSongIndex = (currentSongIndex + 1) % songs.length;
    const nextSong = songs[currentSongIndex];
    playSong(nextSong.name, currentFolder, currentSongIndex);
}

/**
 * Plays the previous song in the playlist
 */
function playPrevious() {
    if (songs.length === 0) return;

    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    const previousSong = songs[currentSongIndex];
    playSong(previousSong.name, currentFolder, currentSongIndex);
}

/**
 * Toggles play/pause state
 */
function togglePlayPause() {
    const playButton = document.getElementById("play");
    if (!playButton) return;

    if (currentSong.paused) {
        if (currentSong.src) {
            currentSong.play();
            playButton.src = "svgs/pause.svg";
        } else if (songs.length > 0) {
            playSong(songs[0].name, currentFolder, 0);
        }
    } else {
        currentSong.pause();
        playButton.src = "svgs/play.svg";
    }
}

// ============================================
// VOLUME CONTROL
// ============================================

/**
 * Sets up volume control functionality
 */
function setupVolumeControl() {
    const volumeRange = document.getElementById("vol-range");
    const volumeIcon = document.getElementById("Volume");

    if (!volumeRange || !volumeIcon) return;

    // Set initial volume
    currentSong.volume = 0.5;
    volumeRange.value = 50;

    // Volume change event
    volumeRange.addEventListener("input", (e) => {
        const volume = e.target.value / 100;
        currentSong.volume = volume;

        // Update volume icon based on level (only use available icons)
        if (volume === 0) {
            volumeIcon.src = "svgs/mute.svg";
        } else {
            volumeIcon.src = "svgs/volume.svg";
        }
    });

    // Volume icon click to mute/unmute
    volumeIcon.addEventListener("click", () => {
        if (currentSong.volume > 0) {
            currentSong.volume = 0;
            volumeRange.value = 0;
            volumeIcon.src = "svgs/mute.svg";
        } else {
            currentSong.volume = 0.5;
            volumeRange.value = 50;
            volumeIcon.src = "svgs/volume.svg";
        }
    });
}

// ============================================
// SEEK BAR CONTROL
// ============================================

/**
 * Sets up seek bar functionality
 */
function setupSeekBar() {
    const seekBar = document.querySelector(".seekBar");
    const circle = document.querySelector(".circle");
    const songTimeDisplay = document.querySelector(".song-time");

    if (!seekBar || !circle) return;

    // Update seek bar as song plays
    currentSong.addEventListener("timeupdate", () => {
        if (currentSong.duration) {
            const percent = (currentSong.currentTime / currentSong.duration) * 100;
            circle.style.left = `${percent}%`;

            // Update progress bar width using CSS custom property
            seekBar.style.setProperty('--progress', `${percent}%`);

            // Update time display
            if (songTimeDisplay) {
                songTimeDisplay.innerHTML = `
                    <span style="font-size: 12px; color: #adabab;">
                        ${secondsToMinutesSeconds(currentSong.currentTime)} / 
                        ${secondsToMinutesSeconds(currentSong.duration)}
                    </span>
                `;
            }
        }
    });

    // Click on seek bar to jump to position
    seekBar.addEventListener("click", (e) => {
        if (currentSong.duration) {
            const rect = seekBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            currentSong.currentTime = percent * currentSong.duration;
        }
    });

    // Auto-play next song when current song ends
    currentSong.addEventListener("ended", () => {
        playNext();
    });
}

// ============================================
// UI CONTROLS
// ============================================

/**
 * Sets up all playback control buttons
 */
function setupPlaybackControls() {
    // Play/Pause button
    const playButton = document.getElementById("play");
    if (playButton) {
        playButton.addEventListener("click", togglePlayPause);
    }

    // Previous button
    const previousButton = document.getElementById("previous");
    if (previousButton) {
        previousButton.addEventListener("click", playPrevious);
    }

    // Next button
    const nextButton = document.getElementById("next");
    if (nextButton) {
        nextButton.addEventListener("click", playNext);
    }
}

/**
 * Sets up hamburger menu for mobile responsiveness
 */
function setupHamburgerMenu() {
    const hamburger = document.querySelector(".hamburger");
    const leftBox = document.querySelector(".left-box");
    const closeButton = document.querySelector(".close");
    const cancelButton = document.getElementById("cancelBtn");

    if (hamburger && leftBox) {
        hamburger.addEventListener("click", () => {
            leftBox.style.left = "0";
            leftBox.classList.add("active");
        });
    }

    if (closeButton && leftBox) {
        closeButton.addEventListener("click", () => {
            leftBox.style.left = "-120%";
            leftBox.classList.remove("active");
        });
    }

    // Cancel button functionality
    if (cancelButton && leftBox) {
        cancelButton.addEventListener("click", () => {
            leftBox.style.left = "-120%";
            leftBox.classList.remove("active");
        });
    }
}

/**
 * Sets up keyboard shortcuts
 */
function setupKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
        switch (e.key.toLowerCase()) {
            case " ":
            case "k":
                e.preventDefault();
                togglePlayPause();
                break;
            case "arrowright":
                e.preventDefault();
                if (currentSong.duration) {
                    currentSong.currentTime = Math.min(
                        currentSong.currentTime + 5,
                        currentSong.duration
                    );
                }
                break;
            case "arrowleft":
                e.preventDefault();
                if (currentSong.duration) {
                    currentSong.currentTime = Math.max(
                        currentSong.currentTime - 5,
                        0
                    );
                }
                break;
            case "arrowup":
                e.preventDefault();
                currentSong.volume = Math.min(currentSong.volume + 0.1, 1);
                document.getElementById("vol-range").value = currentSong.volume * 100;
                break;
            case "arrowdown":
                e.preventDefault();
                currentSong.volume = Math.max(currentSong.volume - 0.1, 0);
                document.getElementById("vol-range").value = currentSong.volume * 100;
                break;
            case "n":
                e.preventDefault();
                playNext();
                break;
            case "p":
                e.preventDefault();
                playPrevious();
                break;
            case "m":
                e.preventDefault();
                const volumeIcon = document.getElementById("Volume");
                if (currentSong.volume > 0) {
                    currentSong.volume = 0;
                    document.getElementById("vol-range").value = 0;
                    volumeIcon.src = "svgs/mute.svg";
                } else {
                    currentSong.volume = 0.5;
                    document.getElementById("vol-range").value = 50;
                    volumeIcon.src = "svgs/volume.svg";
                }
                break;
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Hides the loading screen with animation
 */
function hideLoadingScreen() {
    const loadingScreen = document.getElementById("loadingScreen");
    if (loadingScreen) {
        loadingScreen.classList.add("hidden");
        // Remove from DOM after animation completes
        setTimeout(() => {
            loadingScreen.style.display = "none";
        }, 500);
    }
}

/**
 * Main initialization function
 */
async function init() {
    console.log("🎵 Initializing Spotify Clone...");

    // Display all available albums
    displayAlbums();

    // Load first album's songs by default
    if (albums.length > 0) {
        await getSongs(albums[0].folder);
    }

    // Setup all controls
    setupPlaybackControls();
    setupVolumeControl();
    setupSeekBar();
    setupHamburgerMenu();
    setupKeyboardShortcuts();

    // Hide loading screen after everything is loaded
    hideLoadingScreen();

    console.log("✅ Spotify Clone initialized successfully!");
    console.log("📌 Keyboard Shortcuts:");
    console.log("   Space/K: Play/Pause");
    console.log("   N: Next Song");
    console.log("   P: Previous Song");
    console.log("   M: Mute/Unmute");
    console.log("   ←/→: Seek -5s/+5s");
    console.log("   ↑/↓: Volume Up/Down");
}

// ============================================
// START APPLICATION
// ============================================

// Wait for DOM to be ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

// Also hide loading screen when window fully loads (including images)
window.addEventListener("load", () => {
    hideLoadingScreen();
});
