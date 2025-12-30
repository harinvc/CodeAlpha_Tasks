// Get elements
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const volumeSlider = document.getElementById("volume-slider");
const playlistEl = document.getElementById("playlist");
const fileUpload = document.getElementById("file-upload");
const dropZone = document.getElementById("drop-zone");

// Start with empty playlist or default example
let songs = [
    // You can keep default online songs here if you want, or leave it empty []
];

let songIndex = 0;
let isPlaying = false;

// 1. Load Song
function loadSong(song) {
    if (!song) {
        title.innerText = "No Song Selected";
        artist.innerText = "...";
        return;
    }
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.path;
}

// 2. Play/Pause Logic
function playSong() {
    isPlaying = true;
    playBtn.innerText = "⏸";
    audio.play().catch(e => {
        console.warn("Playback error:", e);
        isPlaying = false;
        playBtn.innerText = "▶";
    });
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerText = "▶";
    audio.pause();
}

function togglePlay() {
    if (songs.length === 0) return;
    isPlaying ? pauseSong() : playSong();
}

// 3. Next/Prev
function nextSong() {
    if (songs.length === 0) return;
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

function prevSong() {
    if (songs.length === 0) return;
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

// 4. Progress & Volume (Same as before)
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    if (isNaN(duration)) return;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    
    // Time formatting
    const format = (t) => {
        const m = Math.floor(t / 60);
        const s = Math.floor(t % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };
    
    durationEl.innerText = format(duration);
    currentTimeEl.innerText = format(currentTime);
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (!isNaN(duration)) audio.currentTime = (clickX / width) * duration;
}

// 5. Playlist Builder
function buildPlaylist() {
    playlistEl.innerHTML = "";
    songs.forEach((song, index) => {
        const item = document.createElement("div");
        item.classList.add("playlist-item");
        item.innerText = `${song.title}`;
        item.addEventListener("click", () => {
            songIndex = index;
            loadSong(song);
            playSong();
        });
        playlistEl.appendChild(item);
    });
}

// --- NEW: FILE UPLOAD & DRAG/DROP LOGIC ---

// Handle File Selection via Button
fileUpload.addEventListener("change", (e) => {
    addFilesToPlaylist(e.target.files);
});

// Handle Drag & Drop
dropZone.addEventListener("dragover", (e) => {
    e.preventDefault(); // Essential to allow dropping
    dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    addFilesToPlaylist(e.dataTransfer.files);
});

function addFilesToPlaylist(files) {
    if (files.length > 0) {
        // Convert FileList to Array and loop
        Array.from(files).forEach(file => {
            if (file.type.startsWith("audio/")) {
                const song = {
                    title: file.name.replace(/\.[^/.]+$/, ""), // Remove extension
                    artist: "Local File",
                    path: URL.createObjectURL(file) // Create temporary playable URL
                };
                songs.push(song);
            }
        });
        
        // Refresh UI
        buildPlaylist();
        
        // If this was the first song added, load it automatically
        if (songs.length === files.length) {
            songIndex = 0;
            loadSong(songs[0]);
        }
    }
}

// Event Listeners
playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", nextSong);
progressContainer.addEventListener("click", setProgress);
volumeSlider.addEventListener("input", (e) => audio.volume = e.target.value);