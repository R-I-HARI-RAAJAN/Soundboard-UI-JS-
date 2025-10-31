document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('soundboard-container');
    const audioPlayer = document.getElementById('audio-player');
    const soundButtons = document.querySelectorAll('.sound-button');

    // Add event listeners to all sound buttons
    soundButtons.forEach(button => {
        button.addEventListener('click', () => {
            const soundFile = button.getAttribute('data-sound');
            const animationClass = button.getAttribute('data-animation-class');
            
            // 1. **Play the Sound**
            // IMPORTANT: Replace 'path/to/' with the actual path to your sound files (e.g., sound1.mp3)
            audioPlayer.src = `path/to/${soundFile}`; 
            audioPlayer.play();

            // 2. **Trigger the Animation**
            
            // First, remove any existing animation class to reset/restart the animation
            // This ensures a new click triggers the effect fresh.
            // NOTE: A more complex solution might store the previous class and only remove it.
            container.classList.remove('strobe', 'wave-ripple', 'color-shift'); 
            
            // Add the new animation class
            container.classList.add(animationClass, 'animated');

            // 3. **Synchronize Animation with Sound Duration**
            
            // The `loadedmetadata` event ensures we know the sound's duration before setting a timeout.
            audioPlayer.onloadedmetadata = function() {
                const duration = audioPlayer.duration * 1000; // Convert to milliseconds
                
                // Set the CSS variable for animation duration to match the audio
                container.style.setProperty('--animation-duration', `${audioPlayer.duration}s`);
                
                // Remove the animation class once the sound finishes
                setTimeout(() => {
                    container.classList.remove(animationClass, 'animated');
                    container.style.removeProperty('--animation-duration'); // Reset duration
                }, duration);
            };
            
            // If metadata is already loaded (common on subsequent plays)
            if (audioPlayer.readyState >= 2) { 
                audioPlayer.onloadedmetadata(); // Call the logic immediately
            }
        });
    });
});