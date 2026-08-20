/**
 * Sound Effects Manager
 * Handles audio playback synchronized with animations
 */
export class SoundEffectsManager {
    constructor() {
        this.sounds = {};
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.value = 0.7;
    }

    /**
     * Create a simple beep sound (no file needed)
     */
    createBeepSound(frequency = 440, duration = 0.1) {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.frequency.value = frequency;
        osc.type = 'sine';

        gain.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.audioContext.currentTime);
        osc.stop(this.audioContext.currentTime + duration);
    }

    /**
     * Create a whoosh sound
     */
    playWhoosh() {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, this.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.3);

        gain.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.audioContext.currentTime);
        osc.stop(this.audioContext.currentTime + 0.3);
    }

    /**
     * Create a bounce/jump sound
     */
    playBounce() {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const osc = this.audioContext.createOscillator();
                const gain = this.audioContext.createGain();

                osc.frequency.value = 400 - i * 50;
                osc.type = 'sine';

                gain.gain.setValueAtTime(0.2, this.audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

                osc.connect(gain);
                gain.connect(this.masterGain);

                osc.start(this.audioContext.currentTime);
                osc.stop(this.audioContext.currentTime + 0.1);
            }, i * 50);
        }
    }

    /**
     * Create a laugh sound effect
     */
    playLaugh() {
        const laughPattern = [600, 500, 400, 500, 600];
        laughPattern.forEach((freq, index) => {
            setTimeout(() => {
                this.createBeepSound(freq, 0.15);
            }, index * 150);
        });
    }

    /**
     * Create a comedy "bonk" sound
     */
    playBonk() {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.frequency.setValueAtTime(150, this.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(75, this.audioContext.currentTime + 0.15);

        gain.gain.setValueAtTime(0.4, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.audioContext.currentTime);
        osc.stop(this.audioContext.currentTime + 0.15);
    }

    /**
     * Set master volume (0 to 1)
     */
    setVolume(value) {
        this.masterGain.gain.value = Math.max(0, Math.min(1, value));
    }

    /**
     * Mute/unmute
     */
    toggle() {
        this.masterGain.gain.value = this.masterGain.gain.value > 0 ? 0 : 0.7;
    }
}
