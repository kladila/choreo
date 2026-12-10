class Choreographie {
    constructor(name, dances, audio = null) {
        this.name = name;
        this.audio = audio;
        this.dances = dances;
    }

    static load(info) {
        return new Choreographie(info.name, info.dances.map((d) => Dance.load(d)), info.audio);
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