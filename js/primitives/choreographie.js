class Choreographie {
    constructor(name, dances) {
        this.name = name;
        this.dances = dances;

        this.startTime = null;
        this.running = false;
    }

    static load(info) {
        return new Choreographie(info.name, info.dances.map((d) => Dance.load(d)));
    }

    play() {
        this.running = true;
        this.startTime = null;
        playTimeInput.max = this.dauer();
    }

    pause() {
        this.running = false;
    }

    stop() {
        this.running = false;
        this.startTime = null;
    }

    dauer() {
        return this.dances.reduce((t, d) => t += d.dauer(), 0);
    }

    update(time) {
        if (!this.running) {
            return;
        }
        if (this.startTime == null) {
            this.startTime = time;
            this.display();
        }
        let now = (time - this.startTime);
        let pos = 0;
        let dance = null;
        let ends = null;
        //console.debug("Now: " + now);
        playTimeInput.value = now;
        let seconds = Math.floor(now / 1000);
        playTimeValue.innerText = (seconds - (seconds %= 60)) / 60 + (9 < seconds ? ":" : ":0") + seconds;
        while(pos < this.dances.length) {
            dance = this.dances[pos];
            if (now > dance.dauer()) {
                now -= dance.dauer();
                ends = dance.ends();
                pos++;
            } else {
                //console.log("Tanz " + (pos + 1) + ": " + dance.name);
                dance.update(now, ends);
                return;
            }
        }
        alert("Fertig. ENDE");
        this.stop();
    }

    display() {
        if (this.running) {
            document.title = document.title.replace(/-.*/g, "- " + this.name);
            choreoLabel.innerText = " - " + this.name;
        } else {
            document.title = document.title.replace(/-.*/g, "- Grundgerüst");
            choreoLabel.innerText = " - " + this.name + " (PAUSE)";
        }
    }
}