<<<<<<< HEAD
class Player {
    constructor(choreo) {
        this.choreo = choreo;
        this.running = false;
        this.startTime = null;
        this.pausedAt = null;
    }

    enable() {

    }

    disable() {
    }
    
    /* UPDATE */
    update(time = 0.0) {
        if (!this.running) {
            this.startTime = time;
            return;
        }
        let timeStamp = time - this.startTime;
        //console.debug("Now: " + timeStamp);
        playTimeInput.value = timeStamp;
        let seconds = Math.floor(timeStamp / 1000);
        playTimeValue.innerText = (seconds - (seconds %= 60)) / 60 + (9 < seconds ? ":" : ":0") + seconds;

        let result = choreo.update(timeStamp);

        if(!result) {
            this.stop();
            alert("Ende. FERTIG!");
        }
    }

    skipTo(timeStamp) {
        this.running = true;
        this.update(this.startTime + Number.parseFloat(timeStamp));
        this.pause();
    }


    play() {
        if (this.pausedAt) {
            this.startTime -= this.pausedAt;
            this.pausedAt = null;
        }
        this.running = true;
    }

    pause() {
        this.pausedAt = Number.parseFloat(playTimeInput.value);
        this.running = false;
    }

    stop() {
        this.running = false;
    }
=======
class Player {
    constructor(choreo) {
        this.choreo = choreo;
        this.running = false;
        this.startTime = null;
        this.pausedAt = null;
    }

    enable() {

    }

    disable() {
    }
    
    /* UPDATE */
    update(time = 0.0) {
        if (!this.running) {
            this.startTime = time;
            return;
        }
        let timeStamp = time - this.startTime;
        //console.debug("Now: " + timeStamp);
        playTimeInput.value = timeStamp;
        let seconds = Math.floor(timeStamp / 1000);
        playTimeValue.innerText = (seconds - (seconds %= 60)) / 60 + (9 < seconds ? ":" : ":0") + seconds;

        let result = choreo.update(timeStamp);

        if(!result) {
            this.stop();
            alert("Ende. FERTIG!");
        }
    }

    skipTo(timeStamp) {
        this.running = true;
        this.update(this.startTime + Number.parseFloat(timeStamp));
        this.pause();
    }


    play() {
        if (this.pausedAt) {
            this.startTime -= this.pausedAt;
            this.pausedAt = null;
        }
        this.running = true;
    }

    pause() {
        this.pausedAt = Number.parseFloat(playTimeInput.value);
        this.running = false;
    }

    stop() {
        this.running = false;
    }
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}