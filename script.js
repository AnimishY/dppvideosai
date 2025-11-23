const videos = document.querySelectorAll('.video');
let currentIndex = 0;

// Disable right-click and controls on all videos
videos.forEach(video => {
    video.controls = false;
    video.disablePictureInPicture = true;
    video.controlsList = 'nodownload nofullscreen noremoteplayback';
    
    // Prevent context menu
    video.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
});

// Function to play next video
function playNextVideo() {
    const currentVideo = videos[currentIndex];
    const nextIndex = (currentIndex + 1) % videos.length;
    const nextVideo = videos[nextIndex];

    // Add fading-out class to current video
    currentVideo.classList.add('fading-out');
    
    // Remove active class after fade (go to black)
    setTimeout(() => {
        currentVideo.classList.remove('active', 'fading-out');
        currentVideo.pause();
        currentVideo.currentTime = 0;
        
        // Wait in black screen, then fade in next video
        setTimeout(() => {
            nextVideo.classList.add('active');
            nextVideo.play().catch(err => {
                console.log('Autoplay prevented:', err);
            });
        }, 200); // 200ms black screen
    }, 1500);

    currentIndex = nextIndex;
}

// Start playing the first video
videos[currentIndex].play().catch(err => {
    console.log('Autoplay prevented. Click to start:', err);
    // If autoplay is blocked, add a click listener to start
    document.body.addEventListener('click', function startOnClick() {
        videos[currentIndex].play();
        document.body.removeEventListener('click', startOnClick);
    }, { once: true });
});

// Listen for video end event
videos.forEach(video => {
    video.addEventListener('ended', playNextVideo);
});

// Prevent keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'ArrowDown') {
        e.preventDefault();
    }
});