document.addEventListener("DOMContentLoaded", () => {
    // --- Toggle music player ---
    const toggleBtn = document.getElementById("toggle-player");
    const player = document.getElementById("music-player");

    toggleBtn.addEventListener("click", () => {
        player.classList.toggle("active");
        player.classList.toggle("hidden"); // also toggle hidden class
    });

    // --- Skills levitate ---
    const skills = document.querySelectorAll('.skills li');
    skills.forEach(skill => {
        skill.addEventListener('mouseenter', () => skill.classList.add('levitate'));
        skill.addEventListener('mouseleave', () => skill.classList.remove('levitate'));
    });

    // --- Project cards levitate ---
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => card.classList.add('levitate'));
        card.addEventListener('mouseleave', () => card.classList.remove('levitate'));
    });

    // --- Music Player Elements ---
    const audio = document.getElementById("audio");
    const playBtn = document.getElementById("play");
    const pauseBtn = document.getElementById("pause");
    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");
    const volumeSlider = document.getElementById("volume");
    const progress = document.getElementById("progress");
    const trackNameDisplay = document.getElementById("track-name");
    const trackCover = document.getElementById("track-cover");

    const tracks = [
        { src: "music/Dreamless.mp3", name: "Dreamless", cover: "img/cover-dreamless.jpg" },
        { src: "music/Over_the_Spring.mp3", name: "Over the Spring", cover: "img/cover-spring.jpg" },
        { src: "music/A_life_with_you.mp3", name: "A Life With You", cover: "img/cover-life.jpg" },
        { src: "music/Twilight.mp3", name: "Twilight", cover: "img/cover-twilight.jpg" },
        { src: "music/Vanish.mp3", name: "Vanish", cover: "img/cover-vanish.jpg" }
    ];

    let currentTrack = 0;

    function updateTrack() {
        audio.src = tracks[currentTrack].src;
        trackNameDisplay.textContent = tracks[currentTrack].name;
        trackCover.src = tracks[currentTrack].cover;
        audio.play();
    }

    // Play / Pause buttons
    playBtn.addEventListener("click", () => audio.play());
    pauseBtn.addEventListener("click", () => audio.pause());

    // Next / Previous buttons
    nextBtn.addEventListener("click", () => {
        currentTrack = (currentTrack + 1) % tracks.length;
        updateTrack();
    });

    prevBtn.addEventListener("click", () => {
        currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
        updateTrack();
    });

    // Volume control
    audio.volume = volumeSlider.value;
    volumeSlider.addEventListener("input", () => {
        audio.volume = volumeSlider.value;
    });

    // Auto-next
    audio.addEventListener("ended", () => {
        currentTrack = (currentTrack + 1) % tracks.length;
        updateTrack();
    });

    // Progress bar
    audio.addEventListener("timeupdate", () => {
        progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    });

    progress.addEventListener("input", () => {
        audio.currentTime = (progress.value / 100) * audio.duration;
    });
});
