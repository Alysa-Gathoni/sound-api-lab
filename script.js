const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("mute");
const timeDisplay = document.getElementById("time");
const durationDisplay = document.getElementById("duration");
const seekSlider = document.getElementById("seek");
const speedSelect = document.getElementById("speed");
const loopBtn = document.getElementById("loop");
const skipBackBtn = document.getElementById("skipBack");
const skipForwardBtn = document.getElementById("skipForward");
const audioFileInput = document.getElementById("audioFileInput");

let lastVolume = 1;
let isLooping = false;

// Load audio file
audioFileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        audio.src = url;
        audio.load();
        
        playPauseIcon.textContent = audio.paused ? "▶️" : "⏸️";
        muteIcon.textContent = audio.muted ? "🔇" : "🔊";
        const percent = Math.round(audio.volume * 100);
        volumeSlider.value = percent;
        document.getElementById("volumePercent").textContent = percent + "%";
    }
});

// Volume Control
volumeSlider.addEventListener("input", () => {
    const sliderValue = Number(volumeSlider.value);
    audio.volume = sliderValue / 100;
    document.getElementById("volumePercent").textContent = sliderValue + "%";
    if (sliderValue === 0) {
        audio.muted = true;
        muteIcon.textContent = "🔇";
    } else {
        if (audio.muted) {
            audio.muted = false;
        }
        muteIcon.textContent = "🔊";
        lastVolume = sliderValue / 100;
    }
});

audio.addEventListener("volumechange", () => {
    const percent = Math.round(audio.volume * 100);
    volumeSlider.value = percent;
    document.getElementById("volumePercent").textContent = percent + "%";
    muteIcon.textContent = audio.muted || audio.volume === 0 ? "🔇" : "🔊";
});

const muteIcon = document.getElementById("muteIcon");
muteBtn.addEventListener("click", () => {
    if (audio.muted || audio.volume === 0) {
        audio.muted = false;
        if (audio.volume === 0 && lastVolume > 0) {
            audio.volume = lastVolume;
        }
        muteIcon.textContent = "🔊";
    } else {
        audio.muted = true;
        muteIcon.textContent = "🔇";
    }
    volumeSlider.value = Math.round(audio.volume * 100);
});

// Loop
loopBtn.addEventListener("click", () => {
    isLooping = !isLooping;
    audio.loop = isLooping;
    loopBtn.classList.toggle("active", isLooping);
});

// Playback Speed Control
speedSelect.addEventListener("change", () => {
    audio.playbackRate = parseFloat(speedSelect.value);
});

// Skip Forward/Backward
skipBackBtn.addEventListener("click", () => {
    audio.currentTime = Math.max(0, audio.currentTime - 10);
});
skipForwardBtn.addEventListener("click", () => {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
});

seekSlider.addEventListener("input", () => {
    audio.currentTime = (seekSlider.value / 100) * audio.duration;
});

audio.addEventListener("timeupdate", () => {
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);
    if (seconds < 10) seconds = "0" + seconds;
    timeDisplay.textContent = `${minutes}:${seconds}`;
    // Seek bar
    if (audio.duration) {
        seekSlider.value = (audio.currentTime / audio.duration) * 100;
    }
});

// Display Duration
audio.addEventListener("loadedmetadata", () => {
    let minutes = Math.floor(audio.duration / 60);
    let seconds = Math.floor(audio.duration % 60);
    if (seconds < 10) seconds = "0" + seconds;
    durationDisplay.textContent = `${minutes}:${seconds}`;
});

// Play/Pause
const playPauseIcon = document.getElementById("playPauseIcon");
playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playPauseIcon.textContent = "⏸️";
    } else {
        audio.pause();
        playPauseIcon.textContent = "▶️";
    }
});

window.addEventListener("DOMContentLoaded", () => {
    playPauseIcon.textContent = audio.paused ? "▶️" : "⏸️";
    muteIcon.textContent = audio.muted || audio.volume === 0 ? "🔇" : "🔊";
    const percent = Math.round(audio.volume * 100);
    volumeSlider.value = percent;
    document.getElementById("volumePercent").textContent = percent + "%";
});

// Keyboard Controls
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        playPauseBtn.click();
    }
    if (e.code === "ArrowUp" || e.code === "AudioVolumeUp") {
        let newVol = Math.min(100, Number(volumeSlider.value) + 10);
        volumeSlider.value = newVol;
        audio.volume = newVol / 100;
    }
    if (e.code === "ArrowDown" || e.code === "AudioVolumeDown") {
        let newVol = Math.max(0, Number(volumeSlider.value) - 10);
        volumeSlider.value = newVol;
        audio.volume = newVol / 100;
    }
    if (e.code === "ArrowLeft") {
        audio.currentTime = Math.max(0, audio.currentTime - 10);
    }
    if (e.code === "ArrowRight") {
        audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
    }
});