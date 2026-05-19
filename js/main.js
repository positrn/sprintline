// Main app initialization

document.addEventListener('DOMContentLoaded', () => {
    // Load game state from localStorage if available
    const savedState = localStorage.getItem('sprintlineGameState');
    if (savedState) {
        try {
            const loaded = JSON.parse(savedState);
            Object.assign(GAME_STATE, loaded);
        } catch (e) {
            console.log('Could not load saved state');
        }
    }

    // Render start screen
    renderScreen('start');

    // Auto-save game state every 5 seconds
    setInterval(() => {
        localStorage.setItem('sprintlineGameState', JSON.stringify(GAME_STATE));
    }, 5000);

    // Also save before leaving
    window.addEventListener('beforeunload', () => {
        localStorage.setItem('sprintlineGameState', JSON.stringify(GAME_STATE));
    });
});