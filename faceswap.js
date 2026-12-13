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
        this.recordBtn = document.getElementById('fsRecord');
        this.recorder = null;
        this.audioInput = document.getElementById('fsAudio');
        this.audio = new Audio();
        this.trackSelect = document.getElementById('fsTrack');
        this.trackSelect.addEventListener('change', () => this.loadTrack());
        this.audio.loop = true;
        this.audioInput.addEventListener('change', () => this.loadAudio());
        this.video.addEventListener('play', () => this.audio.src && this.audio.play().catch(() => {}));
        this.video.addEventListener('pause', () => this.audio.pause());
        this.video.addEventListener('seeked', () => { this.audio.currentTime = this.video.currentTime; });
        this.recordBtn.addEventListener('click', () => this.toggleRecording());
        this.video.addEventListener('ended', () => this.stopRecording());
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
            this.recordBtn.disabled = !this.canvas.captureStream || !window.MediaRecorder;
            this.video.play().catch(() => {});
        }, { once: true });
    }

    loadTrack() {
        this.audioInput.value = '';
        this.setAudioSource(this.trackSelect.value);
    }

    setAudioSource(url) {
        if (this.audio.src.startsWith('blob:')) URL.revokeObjectURL(this.audio.src);
        this.audio.removeAttribute('src');
        this.video.muted = !!url;
        if (!url) return;
        this.audio.src = url;
        this.audio.currentTime = this.video.currentTime;
        if (!this.video.paused) this.audio.play().catch(() => {});
    }

    loadAudio() {
        const file = this.audioInput.files[0];
        this.trackSelect.value = '';
        this.setAudioSource(file ? URL.createObjectURL(file) : '');
    }

    toggleRecording() {
        if (this.recorder) return this.stopRecording();
        const stream = this.canvas.captureStream(30);
        const source = this.audio.src ? this.audio : this.video;
        const media = source.captureStream ? source.captureStream() : null;
        if (media) media.getAudioTracks().forEach(t => stream.addTrack(t));
        const chunks = [];
        this.recorder = new MediaRecorder(stream);
        this.recorder.ondataavailable = e => e.data.size && chunks.push(e.data);
        this.recorder.onstop = () => {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob(chunks, { type: this.recorder.mimeType }));
            a.download = 'faceswap-video.webm';
            a.click();
            URL.revokeObjectURL(a.href);
            this.recorder = null;
            this.recordBtn.textContent = '⏺ Record & download';
        };
        this.recorder.start();
        this.recordBtn.textContent = '⏹ Stop & download';
        if (this.video.paused) this.video.play().catch(() => {});
    }

    stopRecording() {
        if (this.recorder && this.recorder.state !== 'inactive') this.recorder.stop();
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
