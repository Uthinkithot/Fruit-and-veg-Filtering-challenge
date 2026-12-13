// Face Swap: replaces faces in a locally loaded video with a produce emoji.
// Runs entirely in the browser; the video never leaves the device.
class FaceSwap {
    constructor() {
        this.fileInput = document.getElementById('fsFile');
        this.emojiSelect = document.getElementById('fsEmoji');
        this.video = document.getElementById('fsVideo');
        this.canvas = document.getElementById('fsCanvas');
        this.status = document.getElementById('fsStatus');
        this.ctx = this.canvas.getContext('2d');
        this.faces = [];
        this.detecting = false;
        this.detector = 'FaceDetector' in window
            ? new window.FaceDetector({ fastMode: true, maxDetectedFaces: 5 })
            : null;

        PRODUCTS_DATA.forEach(p => this.emojiSelect.add(new Option(`${p.emoji} ${p.name}`, p.emoji)));
        this.fileInput.addEventListener('change', () => this.load());
        this.video.addEventListener('play', () => this.loop());
        if (!this.detector) {
            this.status.textContent = 'Face detection is not supported in this browser (try Chrome with experimental web platform features).';
        }
    }

    load() {
        const file = this.fileInput.files[0];
        if (!file) return;
        if (this.video.src) URL.revokeObjectURL(this.video.src);
        this.video.src = URL.createObjectURL(file);
        this.video.addEventListener('loadedmetadata', () => {
            this.canvas.width = this.video.videoWidth;
            this.canvas.height = this.video.videoHeight;
            this.video.play().catch(() => {});
        }, { once: true });
    }

    async detect() {
        if (!this.detector || this.detecting) return;
        this.detecting = true;
        try {
            this.faces = await this.detector.detect(this.video);
        } catch (e) {
            this.faces = [];
        }
        this.detecting = false;
    }

    loop() {
        if (this.video.paused || this.video.ended) return;
        this.detect();
        this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
        for (const { boundingBox: b } of this.faces) {
            const size = Math.max(b.width, b.height) * 1.2;
            this.ctx.font = `${size}px serif`;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(this.emojiSelect.value, b.x + b.width / 2, b.y + b.height / 2);
        }
        requestAnimationFrame(() => this.loop());
    }
}

document.addEventListener('DOMContentLoaded', () => new FaceSwap());
