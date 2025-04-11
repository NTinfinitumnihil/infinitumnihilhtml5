/**
 * Main JavaScript for Infinitum Nihil HTML5 site
 * Minimal script for video preloading and performance optimizations
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Find the main video element
    const mainVideo = document.querySelector('video');
    
    // If video exists on the page
    if (mainVideo) {
        // Force video preloading
        mainVideo.load();
        
        // Add error handling for video
        mainVideo.addEventListener('error', function(e) {
            console.log('Video error:', e);
            // If video fails, ensure the fallback text is visible
            mainVideo.innerHTML = '<p>infinitum nihil</p>';
        });
        
        // Optimize loading behavior
        window.addEventListener('load', function() {
            // Ensure video plays after page load
            mainVideo.play().catch(e => {
                console.log('Autoplay prevented by browser:', e);
                // Add a play button if autoplay is disabled by browser
                const playBtn = document.createElement('button');
                playBtn.innerText = '▶️';
                playBtn.className = 'video-play-btn';
                playBtn.addEventListener('click', () => {
                    mainVideo.play();
                    playBtn.remove();
                });
                mainVideo.parentNode.insertBefore(playBtn, mainVideo.nextSibling);
            });
        });
    }
});