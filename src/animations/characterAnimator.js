/**
 * CharacterAnimator - Handles all character animations
 * Includes walking, jumping, dancing, and funny movements
 */
export class CharacterAnimator {
    constructor(character) {
        this.character = character;
        this.time = 0;
        this.animationState = 'waddle'; // waddle, jump, dance, laugh
        this.stateTimer = 0;
        this.stateChangeDuration = 120; // frames

        this.initialPosition = this.character.position.clone();
        this.initialRotation = this.character.rotation.clone();
    }

    update() {
        this.time += 0.016; // ~60fps
        this.stateTimer++;

        // Change animation state every few frames
        if (this.stateTimer > this.stateChangeDuration) {
            this.changeAnimationState();
            this.stateTimer = 0;
        }

        // Update based on current state
        switch (this.animationState) {
            case 'waddle':
                this.animateWaddle();
                break;
            case 'jump':
                this.animateJump();
                break;
            case 'dance':
                this.animateDance();
                break;
            case 'laugh':
                this.animateLaugh();
                break;
        }
    }

    /**
     * Waddle animation - cute walking motion
     */
    animateWaddle() {
        const waddleSpeed = 1.5;
        const waddleAmount = 0.3;

        // Forward movement
        this.character.position.x = Math.sin(this.time * waddleSpeed) * 2;

        // Side-to-side waddle
        this.character.position.z = Math.cos(this.time * waddleSpeed * 0.5) * 0.5;

        // Rotation (tilt) for waddle effect
        this.character.rotation.z = Math.sin(this.time * waddleSpeed) * 0.1;

        // Bobbing motion
        this.character.position.y = this.initialPosition.y + Math.abs(Math.sin(this.time * waddleSpeed)) * 0.2;
    }

    /**
     * Jump animation - funny bouncing
     */
    animateJump() {
        const jumpSpeed = 2;
        const jumpHeight = 1.5;

        // Vertical bounce
        const jumpProgress = (this.stateTimer % 60) / 60;
        const jumpCurve = Math.sin(jumpProgress * Math.PI);
        this.character.position.y = this.initialPosition.y + jumpCurve * jumpHeight;

        // Squash on landing
        if (jumpProgress > 0.8) {
            this.character.scale.y = 0.8 + (1 - jumpProgress) * 0.2;
            this.character.scale.x = 1 + (1 - jumpProgress) * 0.2;
        } else {
            this.character.scale.y = 1;
            this.character.scale.x = 1;
        }

        // Rotate during jump
        this.character.rotation.z = Math.sin(jumpProgress * Math.PI * 2) * 0.3;
    }

    /**
     * Dance animation - groovy moves
     */
    animateDance() {
        const danceSpeed = 1;
        const danceAmount = 0.4;

        // Hip movement
        this.character.position.x = Math.sin(this.time * danceSpeed) * danceAmount;

        // Head tilt
        this.character.rotation.z = Math.sin(this.time * danceSpeed * 0.5) * 0.15;
        this.character.rotation.x = Math.sin(this.time * danceSpeed * 1.2) * 0.1;

        // Bobbing
        this.character.position.y = this.initialPosition.y + Math.abs(Math.sin(this.time * danceSpeed)) * 0.15;
    }

    /**
     * Laugh animation - funny shaking
     */
    animateLaugh() {
        const laughSpeed = 8;
        const laughAmount = 0.05;

        // Violent shaking
        this.character.position.x = (Math.random() - 0.5) * laughAmount;
        this.character.position.z = (Math.random() - 0.5) * laughAmount;

        // Rotation shake
        this.character.rotation.x = (Math.random() - 0.5) * 0.15;
        this.character.rotation.y = (Math.random() - 0.5) * 0.15;

        // Scale variation (bouncy)
        const bounceAmount = 0.1 + Math.abs(Math.sin(this.time * laughSpeed)) * 0.1;
        this.character.scale.set(1 + bounceAmount * 0.1, 1 - bounceAmount * 0.05, 1 + bounceAmount * 0.1);
    }

    /**
     * Random state transitions for variety
     */
    changeAnimationState() {
        const states = ['waddle', 'jump', 'dance', 'laugh'];
        const randomIndex = Math.floor(Math.random() * states.length);
        this.animationState = states[randomIndex];

        // Reset scale
        this.character.scale.set(1, 1, 1);
    }

    /**
     * Reset animation to initial state
     */
    reset() {
        this.time = 0;
        this.stateTimer = 0;
        this.animationState = 'waddle';
        this.character.position.copy(this.initialPosition);
        this.character.rotation.copy(this.initialRotation);
        this.character.scale.set(1, 1, 1);
    }
}
