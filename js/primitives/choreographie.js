<<<<<<< HEAD
class Choreographie {
    constructor(name, dances) {
        this.name = name;
        this.dances = dances;
    }

    static load(info) {
        return new Choreographie(info.name, info.dances.map((d) => Dance.load(d)));
    }

    dauer() {
        return this.dances.reduce((t, d) => t += d.dauer(), 0);
    }

    update(now) {
        let pos = 0;
        let dance = null;
        let ends = null;
        while(pos < this.dances.length) {
            dance = this.dances[pos];
            if (now > dance.dauer()) {
                now -= dance.dauer();
                ends = dance.ends();
                pos++;
            } else {
                //console.log("Tanz " + (pos + 1) + ": " + dance.name);
                danceNameLbl.innerHTML = dance.name;
                dance.update(now, ends);
                return true;
            }
        }
        return false;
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
=======
class Choreographie {
    constructor(name, dances) {
        this.name = name;
        this.dances = dances;
    }

    static load(info) {
        return new Choreographie(info.name, info.dances.map((d) => Dance.load(d)));
    }

    dauer() {
        return this.dances.reduce((t, d) => t += d.dauer(), 0);
    }

    update(now) {
        let pos = 0;
        let dance = null;
        let ends = null;
        while(pos < this.dances.length) {
            dance = this.dances[pos];
            if (now > dance.dauer()) {
                now -= dance.dauer();
                ends = dance.ends();
                pos++;
            } else {
                //console.log("Tanz " + (pos + 1) + ": " + dance.name);
                danceNameLbl.innerHTML = dance.name;
                dance.update(now, ends);
                return true;
            }
        }
        return false;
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
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}