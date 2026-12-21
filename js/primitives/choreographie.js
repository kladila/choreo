class Choreographie {
    constructor(name, dances, audio = null) {
        this.name = name;
        this.audio = audio;
        this.dances = dances;
    }

    static load(info) {
        const choreo = new Choreographie(info.name, info.dances.map((d) => Dance.load(d)), info.audio);
        if (info.audioDelay) {
            choreo.audioDelay = info.audioDelay;
        }
        return choreo;
    }

    dauer() {
        return this.dances.reduce((t, d) => t += d.dauer(), 0);
    }

    update(now) {
        let [dance, time, ends] = this.getDanceAt(now);
        if (dance) {
            danceNameLbl.innerHTML = dance.name;
            dance.update(time, ends);
            return true;
        }
        return false;
    }

    getBilder() {
        return this.dances.reduce((a, d) => a.push(...d.bilder) && a, []);
    }

    findBildStartTime(bild) {
        let bilder = this.getBilder();
        bilder.length = bilder.indexOf(bild);
        return bilder.reduce((s, b) => s + b.dauer, 0);
    }

    findBildAt(time) {
        let bilder = this.getBilder();
        time += 1;
        return bilder.find((bild, idx) => 0 >= (time -= bild.dauer));
    }

    getDanceAt(time) {
        let pos = 0;
        let dance = null;
        let ends = new Array();

        while(pos < this.dances.length) {
            dance = this.dances[pos];
            if (time > dance.dauer()) {
                time -= dance.dauer();
                ends = dance.ends();
                pos++;
            } else {
                return [dance, time, ends];
            }
        }
        return [null, 0, ends];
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