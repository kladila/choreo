class Player {
    constructor(choreo, audio) {
        this.choreo = choreo;
        this.audio = audio;
        this.running = false;
        this.startTime = null;
        this.pausedAt = null;
    }

    enable() {

    }

    disable() {
        this.running = false;
    }

    setChoreography(choreo) {
        this.choreo = choreo;
        this.startTime = null;
        this.pausedAt = null;
        this.currentTime = 0;   
        this.running = false;
    }

    /* UPDATE */
    update(time = 0.0) {
        if (!this.running) {
            this.startTime = time;
            return;
        }
        this.currentTime = time - this.startTime;

        let result = choreo.update(this.currentTime * 1000);

        if(!result) {
            this.stop();
            alert("Ende. FERTIG!");
        }
    }

    fastSeek(time) {
        this.running = true;
        this.update(this.startTime + time);
        this.pause();
    }


    play() {
        if (this.running) {
            return;
        }
        if(this.choreo.audio) {
            this.audio.src = this.choreo.audio;
            this.audio.play();
        }
        if (this.pausedAt) {
            this.startTime -= this.pausedAt;
            this.audio.currentTime = this.pausedAt;
            this.pausedAt = null;
        }

        this.running = true;
    }

    pause() {
        this.pausedAt = this.currentTime;
        this.audio.pause();
        this.running = false;
    }

    stop() {
        this.pausedAt = null;
        this.audio.pause();
        this.running = false;
    }

    display() {
        if (this.running) {
            document.title = document.title.replace(/-.*/g, "- " + this.choreo.name);
            choreoLabel.innerText = " - " + this.choreo.name;

        } else {
            document.title = document.title.replace(/-.*/g, "- Grundgerüst");
            choreoLabel.innerText = " - " + this.choreo.name + " (PAUSE)";
        }
        if (this.currentTime) {
            playTimeInput.value = this.currentTime * 1000;
            let seconds = Math.floor(this.currentTime);
            playTimeValue.innerText = (seconds - (seconds %= 60)) / 60 + (9 < seconds ? ":" : ":0") + seconds;
        }   
    }
}