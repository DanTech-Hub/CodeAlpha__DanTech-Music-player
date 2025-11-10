
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist-list");
const trackTitle = document.getElementById("track-title");
const fileInput = document.getElementById("file-input");
const streamUrlInput = document.getElementById("stream-url");
const addSongBtn = document.getElementById("add-song-btn");

// Preloaded 10 placeholder tracks
let playlist = [
  { name: "Track 1", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { name: "Track 2", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { name: "Track 3", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { name: "Track 4", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { name: "Track 5", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { name: "Track 6", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
  { name: "Track 7", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
  { name: "Track 8", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { name: "Track 9", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
  { name: "Track 10", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" }
];

let currentIndex = 0;
let isShuffle = false;
let isRepeat = false;

// Load song
function loadSong(index) {
  if (!playlist[index]) return;
  audio.src = playlist[index].url;
  trackTitle.textContent = playlist[index].name;
  updateActiveSong();
}

// Play / Pause
playBtn.addEventListener("click", () => {
  if (audio.paused) audio.play();
  else audio.pause();
});

audio.addEventListener("play", () => {
  playBtn.textContent = "⏸";
  playBtn.classList.add("playing");
});

audio.addEventListener("pause", () => {
  playBtn.textContent = "▶";
  playBtn.classList.remove("playing");
});


// Next / Prev
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function nextSong() {
  if (isShuffle) currentIndex = Math.floor(Math.random() * playlist.length);
  else currentIndex = (currentIndex + 1) % playlist.length;
  loadSong(currentIndex);
  audio.play();
}

function prevSong() {
  if (isShuffle) currentIndex = Math.floor(Math.random() * playlist.length);
  else currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentIndex);
  audio.play();
}

// Shuffle / Repeat
shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.color = isShuffle ? "#0ff" : "#fff";
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.style.color = isRepeat ? "#0ff" : "#fff";
});

audio.addEventListener("ended", () => {
  if (isRepeat) audio.play();
  else nextSong();
});

// Progress
audio.addEventListener("timeupdate", () => {
  if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
  audio.volume = volume.value / 100;
});

// Playlist UI
function updatePlaylist() {
  playlistEl.innerHTML = "";
  playlist.forEach((song, i) => {
    const li = document.createElement("li");
    li.textContent = song.name;
    li.addEventListener("click", () => {
      currentIndex = i;
      loadSong(i);
      audio.play();
    });
    playlistEl.appendChild(li);
  });
  updateActiveSong();
}

function updateActiveSong() {
  [...playlistEl.children].forEach((li, i) => {
    li.classList.toggle("active", i === currentIndex);
  });
}

// Add local files
fileInput.addEventListener("change", (e) => {
  const files = Array.from(e.target.files);
  files.forEach(file => {
    const url = URL.createObjectURL(file);
    playlist.push({name: file.name, url});
  });
  updatePlaylist();
});

// Add streaming URL
addSongBtn.addEventListener("click", () => {
  const url = streamUrlInput.value.trim();
  if (url) {
    playlist.push({name: url, url});
    updatePlaylist();
    streamUrlInput.value = "";
  }
});

// Initial load
updatePlaylist();
loadSong(currentIndex);
