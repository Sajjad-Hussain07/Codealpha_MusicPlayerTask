document.addEventListener("DOMContentLoaded", () => {
    // --- Audio Streams Playlist Array Architecture ---
    const trackDatabase = [
        {
            title: "Hoor Official",
            artist: "Samar Jafri",
            art: "https://i.scdn.co/image/ab67616d0000b273c8a91558b903c9010001dd4c",
            source: "Songs/Hoor.mp3"
        },
        {
            title: "Are Sher Jana Sindhi Song",
            artist: "Shafi Faqeer",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAsjg4Na4cHfUPRdnucDUkiJ5dONkEFz5sLg&s",
            source: "Songs/are shahar jana.mp3"
        },
        {
            title: "Har Baar",
            artist: "Samar Jafri & Murtaza Qazilbash",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbJh0ClyZxznylU3Bc3JfFvrW6bVHYLLlG7g&s",
            source: "Songs/Har Baar.mp3"
        },
        {
            title: "Hum Hain Tumhare",
            artist: "Samar Jafri & Murtaza Qazilbash",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE7GChrhnjXKRdKQuPiZ34ZnKnY5Pxg0-JVg&s",
            source: "Songs/Hum.mp3"
        },
        {
            title: "Khasara ",
            artist: "Samar Jafri & Murtaza Qazilbash",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ZE7wSaDNVzo-al6juzYznE6ZpkxP9x_YWA&s",
            source: "Songs/Khasara.mp3"
        },
    ];

    let currentTrackIndex = 0;
    let isTrackPlaying = false;

    // --- DOM Elements Extraction Engine Hooks ---
    const wrapper = document.querySelector(".player-wrapper");
    const audioNode = document.getElementById("audio-engine");
    const trackArt = document.getElementById("track-art");
    const trackTitle = document.getElementById("track-title");
    const trackArtist = document.getElementById("track-artist");
    const playBtn = document.getElementById("play-btn");
    const playIcon = document.getElementById("play-icon");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const progressSlider = document.getElementById("progress-slider");
    const volumeSlider = document.getElementById("volume-slider");
    const currentTimeText = document.getElementById("current-time");
    const totalDurationText = document.getElementById("total-duration");
    const playlistContainer = document.getElementById("playlist-container");

    // --- Core Audio Operations Controller ---
    
    function initializeTrack(index) {
        currentTrackIndex = index;
        const currentTrack = trackDatabase[currentTrackIndex];

        // Hydrating DOM with fresh elements
        audioNode.src = currentTrack.source;
        trackArt.style.backgroundImage = `url('${currentTrack.art}')`;
        trackTitle.textContent = currentTrack.title;
        trackArtist.textContent = currentTrack.artist;
        
        audioNode.load();
        resetProgressBar();
        highlightPlaylistRow();
    }

    function togglePlaybackState() {
        if (!isTrackPlaying) {
            executePlay();
        } else {
            executePause();
        }
    }

    function executePlay() {
        isTrackPlaying = true;
        wrapper.classList.add("playing");
        // Swapping to HTML5 SVG Pause Icon vector path
        playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
        audioNode.play().catch(err => console.log("Streaming error or context block:", err));
    }

    function executePause() {
        isTrackPlaying = false;
        wrapper.classList.remove("playing");
        // Swapping back to HTML5 SVG Play Icon vector path
        playIcon.innerHTML = `<path d="M8 5v14l11-7z"/>`;
        audioNode.pause();
    }

    function processNextTrack() {
        let targetIndex = currentTrackIndex + 1;
        if (targetIndex >= trackDatabase.length) targetIndex = 0; // Playlist loop logic
        initializeTrack(targetIndex);
        if (isTrackPlaying) executePlay();
    }

    function processPreviousTrack() {
        let targetIndex = currentTrackIndex - 1;
        if (targetIndex < 0) targetIndex = trackDatabase.length - 1;
        initializeTrack(targetIndex);
        if (isTrackPlaying) executePlay();
    }

    function syncTimeProgress() {
        if (isNaN(audioNode.duration)) return;
        
        // Compute real time ratio conversions
        const valuePercentage = (audioNode.currentTime / audioNode.duration) * 100;
        progressSlider.value = valuePercentage;

        currentTimeText.textContent = transformSecondsToClock(audioNode.currentTime);
        totalDurationText.textContent = transformSecondsToClock(audioNode.duration);
    }

    function manualScrubTimeline() {
        if (isNaN(audioNode.duration)) return;
        const targetTime = (progressSlider.value / 100) * audioNode.duration;
        audioNode.currentTime = targetTime;
    }

    function transformSecondsToClock(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }

    function resetProgressBar() {
        progressSlider.value = 0;
        currentTimeText.textContent = "0:00";
        totalDurationText.textContent = "0:00";
    }

    // --- Interactive Playlist Sidebar UI Generator ---
    function constructPlaylistUI() {
        playlistContainer.innerHTML = "";
        trackDatabase.forEach((track, idx) => {
            const listRow = document.createElement("li");
            listRow.className = "track-row";
            listRow.dataset.index = idx;

            listRow.innerHTML = `
                <div class="row-details">
                    <div class="row-title">${track.title}</div>
                    <div class="row-artist">${track.artist}</div>
                </div>
                <div class="row-duration">--:--</div>
            `;

            // Row Selection Click Event Mapping
            listRow.addEventListener("click", () => {
                initializeTrack(idx);
                executePlay();
            });

            playlistContainer.appendChild(listRow);

            // Async extraction of track metadata durations using clean temporary standalone audio buffer node
            const audioBuffer = new Audio(track.source);
            audioBuffer.addEventListener("loadedmetadata", () => {
                listRow.querySelector(".row-duration").textContent = transformSecondsToClock(audioBuffer.duration);
            });
        });
    }

    function highlightPlaylistRow() {
        document.querySelectorAll(".track-row").forEach((row, index) => {
            if (index === currentTrackIndex) {
                row.classList.add("active-row");
            } else {
                row.classList.remove("active-row");
            }
        });
    }

    // --- Event Listeners Sub-System Mapping ---
    playBtn.addEventListener("click", togglePlaybackState);
    nextBtn.addEventListener("click", processNextTrack);
    prevBtn.addEventListener("click", processPreviousTrack);
    
    audioNode.addEventListener("timeupdate", syncTimeProgress);
    audioNode.addEventListener("ended", processNextTrack); // Autoplay bonus operational logic feature
    
    progressSlider.addEventListener("input", manualScrubTimeline);
    volumeSlider.addEventListener("input", () => audioNode.volume = volumeSlider.value);

    // --- Master Bootstrap Bootsequence ---
    constructPlaylistUI();
    initializeTrack(0);
});