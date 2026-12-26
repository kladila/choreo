class Player {
    constructor(choreo, audio) {
        this.choreo = choreo;
        this.audio = audio;

        this.#setup();
    }

    #setup() {
        if(this.choreo.audio) {
            this.audio.src = this.choreo.audio;
        }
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
        if (choreo && choreo.audio) {
            this.audio.src = choreo.audio;
            this.audio.load();
        }
        this.startTime = null;
        this.pausedAt = null;
        this.currentTime = 0;   
        this.running = false;
    }

    /* UPDATE */
    update(time = 0.0, skipPlay = false) {
        if (!this.running) {
            this.startTime = time;
            return;
        }
        this.currentTime = time - this.startTime;

        if (this.audio.readyState) {
            if (this.audio.paused) {
                if (this.choreo.audioDelay != null) {
                    if (this.currentTime * 1000 >= this.choreo.audioDelay) {
                        this.audio.currentTime = this.currentTime - this.choreo.audioDelay / 1000;
                    }
                    else{
                        skipPlay = true;
                    }
                }
                if (!skipPlay) {
                    this.audio.play();
                }
            }
        }

        let result = choreo.update(this.currentTime * 1000);

        if(!result) {
            this.stop();
            alert("Die Choreographie ist nun leider schon am Ende. Tschüß!");
        }
    }

    fastSeek(time) {
        this.running = true;
        this.update(this.startTime + time, true);
        this.pause();
    }


    play() {
        if (this.running) {
            return;
        }
        if (this.audio.src) {
            if (!this.choreo.audioDelay) {
                this.audio.play();
            }
        }
        if (this.pausedAt) {
            this.startTime -= this.pausedAt;
            this.audio.currentTime = this.pausedAt;
            if (this.choreo.audioDelay) this.audio.currentTime -= this.choreo.audioDelay / 1000;
            this.pausedAt = null;
        }

        this.running = true;
    }

    pause() {
        if (this.running) {
            this.pausedAt = this.currentTime;
            if (!this.audio.paused) this.audio.pause();
            this.running = false;
        } else {
            this.startTime -= this.pausedAt;
            this.pausedAt = null;
            this.running = true;
        }
    }

    stop() {
        this.pausedAt = null;
        this.audio.pause();
        this.audio.currentTime = 0;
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
        if (this.currentTime != null) {
            playTimeInput.value = this.currentTime * 1000;
            let seconds = Math.floor(this.currentTime);
            let millis = Math.floor((this.currentTime % 1) * 1000);
            playTimeValue.innerText = (seconds - (seconds %= 60)) / 60 + (9 < seconds ? ":" : ":0") + seconds + ( 99 < millis ? "," : 9 < millis ? ",0" : ",00") + millis;
        }   
    }
}