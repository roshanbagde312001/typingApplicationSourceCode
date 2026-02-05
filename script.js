/**
 * SpeedType - Innovative Typing Website
 * Main JavaScript File
 * Handles all typing logic, WPM calculation, and user interactions
 */

// ==========================================
// DOM Elements
// ==========================================
const elements = {
    // Header
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.querySelector('.theme-icon'),
    settingsBtn: document.getElementById('settingsBtn'),
    navBtns: document.querySelectorAll('.nav-btn'),
    
    // Stats
    wpm: document.getElementById('wpm'),
    accuracy: document.getElementById('accuracy'),
    timer: document.getElementById('timer'),
    characters: document.getElementById('characters'),
    progressBar: document.getElementById('progressBar'),
    
    // Settings
    settingsPanel: document.getElementById('settingsPanel'),
    timeSelect: document.getElementById('timeSelect'),
    difficultySelect: document.getElementById('difficultySelect'),
    soundToggle: document.getElementById('soundToggle'),
    caretToggle: document.getElementById('caretToggle'),
    saveSettingsBtn: document.getElementById('saveSettings'),
    closeSettingsBtn: document.getElementById('closeSettings'),
    
    // Typing
    typingContainer: document.getElementById('typingContainer'),
    textDisplay: document.getElementById('textDisplay'),
    hiddenInput: document.getElementById('hiddenInput'),
    cursor: document.getElementById('cursor'),
    restartBtn: document.getElementById('restartBtn'),
    
    // Focus mode
    focusToggle: document.getElementById('focusToggle'),
    
    // Modals
    resultsModal: document.getElementById('resultsModal'),
    customTextModal: document.getElementById('customTextModal'),
    modalClose: document.getElementById('modalClose'),
    customTextClose: document.getElementById('customTextClose'),
    customTextInput: document.getElementById('customTextInput'),
    startCustomBtn: document.getElementById('startCustomBtn'),
    tryAgainBtn: document.getElementById('tryAgainBtn'),
    shareBtn: document.getElementById('shareBtn'),
    
    // Results
    resultWpm: document.getElementById('resultWpm'),
    resultAccuracy: document.getElementById('resultAccuracy'),
    resultCharacters: document.getElementById('resultCharacters'),
    resultTime: document.getElementById('resultTime'),
    correctChars: document.getElementById('correctChars'),
    incorrectChars: document.getElementById('incorrectChars'),
    wordsTyped: document.getElementById('wordsTyped'),
    
    // Footer links
    customTextLink: document.getElementById('customTextLink'),
    historyLink: document.getElementById('historyLink'),
    
    // Toast
    toast: document.getElementById('toast')
};

// ==========================================
// Game State
// ==========================================
let gameState = {
    // Mode settings
    mode: 'time', // 'time', 'words', 'quotes', 'code'
    difficulty: 'medium',
    timeLimit: 60,
    wordCount: 30, // Still used for Words mode internally
    
    // Game status
    isActive: false,
    isPaused: false,
    isComplete: false,
    
    // Statistics
    startTime: null,
    endTime: null,
    correctCharacters: 0,
    incorrectCharacters: 0,
    totalCharacters: 0,
    currentIndex: 0,
    typedText: '',
    
    // Settings
    soundEnabled: true,
    showCaret: true,
    
    // Content
    currentText: '',
    customText: '',
    
    // Timer
    timeRemaining: 60,
    timerInterval: null,
    elapsedTime: 0
};

// ==========================================
// Audio Context for Sound Effects
// ==========================================
let audioContext = null;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

function playSound(type) {
    if (!gameState.soundEnabled) return;
    
    try {
        const ctx = initAudio();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        switch(type) {
            case 'correct':
                oscillator.frequency.value = 800;
                gainNode.gain.value = 0.1;
                oscillator.type = 'sine';
                break;
            case 'incorrect':
                oscillator.frequency.value = 200;
                gainNode.gain.value = 0.1;
                oscillator.type = 'sawtooth';
                break;
            case 'complete':
                oscillator.frequency.value = 600;
                gainNode.gain.value = 0.15;
                oscillator.type = 'sine';
                break;
        }
        
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        oscillator.stop(ctx.currentTime + 0.1);
    } catch(e) {
        // Audio not supported
    }
}

// ==========================================
// Text Generation
// ==========================================
function getRandomText() {
    if (gameState.customText) {
        return gameState.customText;
    }
    
    let textArray;
    
    if (gameState.mode === 'code') {
        const codeData = typingData.code[gameState.difficulty] || typingData.code.medium;
        textArray = codeData;
    } else if (gameState.mode === 'quotes') {
        textArray = typingData[gameState.difficulty].quotes;
    } else {
        // time or words mode - mix of quotes and paragraphs
        const quotes = typingData[gameState.difficulty].quotes;
        const paragraphs = typingData[gameState.difficulty].paragraphs;
        textArray = [...quotes, ...paragraphs];
    }
    
    return textArray[Math.floor(Math.random() * textArray.length)];
}

function getWordCountText(count) {
    let text = '';
    const allTexts = [
        ...typingData.easy.quotes,
        ...typingData.medium.quotes,
        ...typingData.hard.quotes
    ];
    
    while (text.split(' ').length < count) {
        text += ' ' + allTexts[Math.floor(Math.random() * allTexts.length)];
    }
    
    return text.trim().split(' ').slice(0, count).join(' ');
}

// ==========================================
// Render Functions
// ==========================================
function renderText() {
    const text = gameState.currentText;
    let html = '';
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        let className = 'char';
        
        if (i < gameState.typedText.length) {
            className += gameState.typedText[i] === char ? ' correct' : ' incorrect';
        } else if (i === gameState.typedText.length) {
            className += ' current';
        }
        
        html += `<span class="${className}">${escapeHtml(char)}</span>`;
    }
    
    html += `<span class="cursor${gameState.showCaret ? '' : ' hidden'}">|</span>`;
    elements.textDisplay.innerHTML = html;
    
    // Update cursor position
    updateCursorPosition();
}

function updateCursorPosition() {
    const cursorSpan = elements.textDisplay.querySelector('.cursor');
    const currentChar = elements.textDisplay.querySelector('.char.current');
    
    if (cursorSpan && currentChar) {
        const rect = currentChar.getBoundingClientRect();
        const containerRect = elements.textDisplay.getBoundingClientRect();
        
        cursorSpan.style.left = `${rect.left - containerRect.left}px`;
        cursorSpan.style.top = `${rect.top - containerRect.top}px`;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==========================================
// Statistics Calculations
// ==========================================
function calculateWPM() {
    if (!gameState.startTime || gameState.currentIndex === 0) return 0;
    
    const timeElapsed = (Date.now() - gameState.startTime) / 1000 / 60; // in minutes
    const wordsTyped = gameState.correctCharacters / 5;
    
    return Math.round(wordsTyped / timeElapsed) || 0;
}

function calculateAccuracy() {
    const total = gameState.correctCharacters + gameState.incorrectCharacters;
    if (total === 0) return 100;
    
    return Math.round((gameState.correctCharacters / total) * 100);
}

function updateStats() {
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();
    
    elements.wpm.textContent = wpm;
    elements.accuracy.textContent = `${accuracy}%`;
    elements.characters.textContent = gameState.currentIndex;
    
    // Update progress bar
    const progress = (gameState.currentIndex / gameState.currentText.length) * 100;
    elements.progressBar.style.width = `${progress}%`;
}

// ==========================================
// Timer Functions
// ==========================================
function startTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.startTime = Date.now();
    gameState.timeRemaining = gameState.timeLimit;
    gameState.elapsedTime = 0;
    
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(() => {
        if (!gameState.isPaused && gameState.isActive) {
            if (gameState.mode === 'time') {
                gameState.timeRemaining--;
                if (gameState.timeRemaining <= 0) {
                    endGame();
                    return;
                }
            } else {
                // For non-time modes, track elapsed time
                gameState.elapsedTime++;
            }
            updateTimerDisplay();
        }
    }, 1000);
}

function updateTimerDisplay() {
    if (gameState.mode === 'time') {
        const minutes = Math.floor(gameState.timeRemaining / 60);
        const seconds = gameState.timeRemaining % 60;
        elements.timer.textContent = `${minutes > 0 ? minutes + ':' : ''}${seconds.toString().padStart(2, '0')}`;
    } else {
        // Show elapsed time for other modes
        const minutes = Math.floor(gameState.elapsedTime / 60);
        const seconds = gameState.elapsedTime % 60;
        elements.timer.textContent = `${minutes > 0 ? minutes + ':' : ''}${seconds.toString().padStart(2, '0')}`;
    }
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

// ==========================================
// Input Handling
// ==========================================
function handleInput(e) {
    if (!gameState.isActive || gameState.isComplete) return;
    
    const input = e.target.value;
    const lastChar = input.slice(-1);
    
    // Start timer on first character input (for all modes)
    if (!gameState.timerInterval && lastChar && gameState.typedText.length === 0) {
        startTimer();
    }
    
    // Handle backspace
    if (e.inputType === 'deleteContentBackward') {
        gameState.typedText = gameState.typedText.slice(0, -1);
        gameState.currentIndex = Math.max(0, gameState.currentIndex - 1);
    } else {
        // Handle regular input
        const expectedChar = gameState.currentText[gameState.currentIndex];
        
        if (lastChar === expectedChar) {
            gameState.correctCharacters++;
            playSound('correct');
        } else if (lastChar && gameState.currentIndex < gameState.currentText.length) {
            gameState.incorrectCharacters++;
            playSound('incorrect');
        }
        
        gameState.typedText += lastChar;
        gameState.currentIndex++;
    }
    
    // Check if text is complete - append more text for Time mode
    if (gameState.currentIndex >= gameState.currentText.length) {
        if (gameState.mode === 'time') {
            // Append more text for continuous typing
            const moreText = getRandomText();
            gameState.currentText += ' ' + moreText;
            renderText();
        } else {
            // End game for other modes
            endGame();
            return;
        }
    }
    
    renderText();
    updateStats();
    elements.hiddenInput.value = '';
}

function handleKeydown(e) {
    // Prevent default behavior for Tab and Enter only (not space)
    if (['Tab', 'Enter'].includes(e.key) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
    }
    
    // Tab to reset
    if (e.key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey) {
            // Tab + Shift: Focus on input
            elements.hiddenInput.focus();
        } else {
            // Tab alone: Reset
            resetGame();
        }
    }
    
    // Enter to restart when game is complete
    if (e.key === 'Enter' && gameState.isComplete) {
        e.preventDefault();
        resetGame();
    }
    
    // Escape to cancel/focus
    if (e.key === 'Escape') {
        if (elements.settingsPanel.classList.contains('open')) {
            closeSettings();
        } else if (elements.resultsModal.classList.contains('open')) {
            closeResults();
        } else if (elements.customTextModal.classList.contains('open')) {
            closeCustomText();
        } else {
            // Toggle focus mode
            toggleFocusMode();
        }
    }
}

// ==========================================
// Game Control Functions
// ==========================================
function startGame() {
    // Initialize game state
    gameState.isActive = true;
    gameState.isComplete = false;
    gameState.correctCharacters = 0;
    gameState.incorrectCharacters = 0;
    gameState.typedText = '';
    gameState.currentIndex = 0;
    gameState.elapsedTime = 0;
    
    // Get text based on mode
    if (gameState.mode === 'time') {
        gameState.currentText = getRandomText();
    } else if (gameState.mode === 'words') {
        gameState.currentText = getWordCountText(gameState.wordCount);
    } else {
        gameState.currentText = getRandomText();
    }
    
    // Render initial text
    renderText();
    
    // Reset displays
    elements.wpm.textContent = '0';
    elements.accuracy.textContent = '100%';
    elements.characters.textContent = '0';
    elements.progressBar.style.width = '0%';
    
    // Focus input
    elements.hiddenInput.value = '';
    elements.hiddenInput.focus();
    
    // Show timer status - starts on first keystroke
    if (gameState.mode === 'time') {
        elements.timer.textContent = `${gameState.timeLimit}s`;
    } else {
        elements.timer.textContent = '0:00';
    }
    
    // Show toast
    showToast('Start typing!');
}

function endGame() {
    gameState.isActive = false;
    gameState.isComplete = true;
    stopTimer();
    
    // Calculate final stats
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();
    const timeElapsed = gameState.mode === 'time' 
        ? gameState.timeLimit 
        : Math.round((Date.now() - gameState.startTime) / 1000);
    
    // Update results modal
    elements.resultWpm.textContent = wpm;
    elements.resultAccuracy.textContent = `${accuracy}%`;
    elements.resultCharacters.textContent = gameState.currentIndex;
    elements.resultTime.textContent = `${timeElapsed}s`;
    elements.correctChars.textContent = gameState.correctCharacters;
    elements.incorrectChars.textContent = gameState.incorrectCharacters;
    elements.wordsTyped.textContent = Math.round(gameState.currentIndex / 5);
    
    // Save to history
    saveToHistory({
        date: new Date().toISOString(),
        wpm,
        accuracy,
        characters: gameState.currentIndex,
        time: timeElapsed,
        mode: gameState.mode,
        difficulty: gameState.difficulty
    });
    
    // Play completion sound
    playSound('complete');
    
    // Show results modal
    openResults();
    
    // Show toast
    showToast(`Completed! WPM: ${wpm}, Accuracy: ${accuracy}%`);
}

function resetGame() {
    stopTimer();
    
    // Reset state - use saved timeLimit, default to 60 if not set
    gameState.isActive = false;
    gameState.isComplete = false;
    gameState.correctCharacters = 0;
    gameState.incorrectCharacters = 0;
    gameState.typedText = '';
    gameState.currentIndex = 0;
    gameState.elapsedTime = 0;
    
    // Reset displays
    elements.wpm.textContent = '0';
    elements.accuracy.textContent = '100%';
    elements.characters.textContent = '0';
    elements.progressBar.style.width = '0%';
    elements.timer.textContent = gameState.mode === 'time' ? `${gameState.timeLimit}s` : '0:00';
    
    // Clear text display
    elements.textDisplay.innerHTML = '<span class="cursor">|</span>';
    elements.hiddenInput.value = '';
    
    // Close any open modals
    closeResults();
    closeSettings();
    closeCustomText();
    
    // Start new game
    startGame();
}

// ==========================================
// Settings Management
// ==========================================
function openSettings() {
    elements.settingsPanel.classList.add('open');
}

function closeSettings() {
    elements.settingsPanel.classList.remove('open');
}

function saveSettings() {
    // Get values from selects
    gameState.timeLimit = parseInt(elements.timeSelect.value);
    gameState.difficulty = elements.difficultySelect.value;
    gameState.soundEnabled = elements.soundToggle.checked;
    gameState.showCaret = elements.caretToggle.checked;
    
    // Save to localStorage
    localStorage.setItem('speedtype_settings', JSON.stringify({
        timeLimit: gameState.timeLimit,
        difficulty: gameState.difficulty,
        soundEnabled: gameState.soundEnabled,
        showCaret: gameState.showCaret
    }));
    
    // Update UI immediately
    elements.timer.textContent = `${gameState.timeLimit}s`;
    elements.textDisplay.querySelector('.cursor').classList.toggle('hidden', !gameState.showCaret);
    
    // Close settings
    closeSettings();
    
    // Reset game with new settings - timer will use the selected time
    resetGame();
    
    showToast('Settings saved!');
}

function loadSettings() {
    const saved = localStorage.getItem('speedtype_settings');
    if (saved) {
        const settings = JSON.parse(saved);
        
        gameState.timeLimit = settings.timeLimit || 60;
        gameState.difficulty = settings.difficulty || 'medium';
        gameState.soundEnabled = settings.soundEnabled !== false;
        gameState.showCaret = settings.showCaret !== false;
        
        // Update UI
        elements.timeSelect.value = gameState.timeLimit;
        elements.difficultySelect.value = gameState.difficulty;
        elements.soundToggle.checked = gameState.soundEnabled;
        elements.caretToggle.checked = gameState.showCaret;
    }
}

// ==========================================
// Theme Management
// ==========================================
function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    elements.themeIcon.textContent = isDark ? '🌙' : '☀️';
    localStorage.setItem('speedtype_theme', isDark ? 'light' : 'dark');
}

function loadTheme() {
    const saved = localStorage.getItem('speedtype_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    elements.themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// ==========================================
// Focus Mode
// ==========================================
function toggleFocusMode() {
    document.body.classList.toggle('focus-mode');
    elements.focusToggle.classList.toggle('active');
    
    const isFocusMode = document.body.classList.contains('focus-mode');
    showToast(isFocusMode ? 'Focus mode enabled' : 'Focus mode disabled');
}

// ==========================================
// Modal Functions
// ==========================================
function openResults() {
    elements.resultsModal.classList.add('open');
}

function closeResults() {
    elements.resultsModal.classList.remove('open');
}

function openCustomText() {
    elements.customTextModal.classList.add('open');
    elements.customTextInput.focus();
}

function closeCustomText() {
    elements.customTextModal.classList.remove('open');
    elements.customTextInput.value = '';
}

function startCustomText() {
    const text = elements.customTextInput.value.trim();
    if (text) {
        gameState.customText = text;
        gameState.mode = 'custom';
        closeCustomText();
        resetGame();
    } else {
        showToast('Please enter some text');
    }
}

// ==========================================
// History & Statistics
// ==========================================
function saveToHistory(result) {
    let history = JSON.parse(localStorage.getItem('speedtype_history') || '[]');
    history.unshift(result);
    
    // Keep only last 100 entries
    if (history.length > 100) {
        history = history.slice(0, 100);
    }
    
    localStorage.setItem('speedtype_history', JSON.stringify(history));
}

function getHistory() {
    return JSON.parse(localStorage.getItem('speedtype_history') || '[]');
}

function shareResults() {
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();
    const text = `I just got ${wpm} WPM with ${accuracy}% accuracy on SpeedType! 🎯`;
    
    if (navigator.share) {
        navigator.share({
            title: 'SpeedType Results',
            text: text,
            url: window.location.href
        }).catch(() => {
            // Fallback to clipboard
            copyToClipboard(text);
        });
    } else {
        copyToClipboard(text);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Results copied to clipboard!');
    }).catch(() => {
        showToast('Failed to copy results');
    });
}

// ==========================================
// Toast Notifications
// ==========================================
function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add('show');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// ==========================================
// Mode Switching
// ==========================================
function switchMode(mode) {
    gameState.mode = mode;
    
    // Update nav buttons
    elements.navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    
    // Keep the current timeLimit setting, don't reset to 60
    // Just update the timer display if in time mode
    if (gameState.mode === 'time') {
        elements.timer.textContent = `${gameState.timeLimit}s`;
    } else {
        elements.timer.textContent = '0:00';
    }
    
    // Update settings visibility based on mode
    if (mode === 'code') {
        elements.difficultySelect.value = 'easy';
        gameState.difficulty = 'easy';
    }
    
    resetGame();
}

// ==========================================
// Event Listeners
// ==========================================
function initEventListeners() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Settings
    elements.settingsBtn.addEventListener('click', openSettings);
    elements.closeSettingsBtn.addEventListener('click', closeSettings);
    elements.saveSettingsBtn.addEventListener('click', saveSettings);
    
    // Navigation (mode selection)
    elements.navBtns.forEach(btn => {
        btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });
    
    // Typing input
    elements.hiddenInput.addEventListener('input', handleInput);
    elements.hiddenInput.addEventListener('keydown', handleKeydown);
    
    // Restart
    elements.restartBtn.addEventListener('click', resetGame);
    
    // Focus mode
    elements.focusToggle.addEventListener('click', toggleFocusMode);
    
    // Results modal
    elements.modalClose.addEventListener('click', closeResults);
    elements.tryAgainBtn.addEventListener('click', () => {
        closeResults();
        resetGame();
    });
    elements.shareBtn.addEventListener('click', shareResults);
    
    // Custom text modal
    elements.customTextLink.addEventListener('click', (e) => {
        e.preventDefault();
        openCustomText();
    });
    elements.customTextClose.addEventListener('click', closeCustomText);
    elements.startCustomBtn.addEventListener('click', startCustomText);
    elements.customTextInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            startCustomText();
        }
    });
    
    // Close modals on background click
    elements.resultsModal.addEventListener('click', (e) => {
        if (e.target === elements.resultsModal) closeResults();
    });
    elements.customTextModal.addEventListener('click', (e) => {
        if (e.target === elements.customTextModal) closeCustomText();
    });
    
    // Keyboard shortcuts help
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to restart
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            resetGame();
        }
    });
    
    // Click on text display to focus input
    elements.textDisplay.addEventListener('click', () => {
        elements.hiddenInput.focus();
    });
    
    // Handle window resize for cursor position
    window.addEventListener('resize', () => {
        if (gameState.isActive) {
            updateCursorPosition();
        }
    });
}

// ==========================================
// Initialization
// ==========================================
function init() {
    // Load saved settings first
    loadSettings();
    
    // Initialize event listeners
    initEventListeners();
    
    // Load theme after settings
    loadTheme();
    
    // Start the game immediately to show text with correct time limit
    startGame();
    
    // Focus input on load
    setTimeout(() => {
        elements.hiddenInput.focus();
    }, 100);
}

// Start the application
document.addEventListener('DOMContentLoaded', init);

// Also run init immediately if DOM is already loaded
if (document.readyState !== 'loading') {
    init();
}

