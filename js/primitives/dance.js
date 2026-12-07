<<<<<<< HEAD
class Dance {
    constructor(name, instuctions = []) {
        this.name = name;
        this.bilder = instuctions;
    }

    static load(info) {
        return new Dance(info.name, info.bilder ? info.bilder.map((s) => Instruction.load(s)) : []);
    }

    dauer() {
        return this.bilder.reduce((t, s) => t += s.dauer, 0);
    }

    ends() {
        return this.bilder.length > 0 ? this.bilder.slice(-1)[0].positionen : new Array();
    }

    update(time, ends) {
        let pos = 0;
        let bild = null;
        while(pos < this.bilder.length) {
            bild = this.bilder[pos];
            if(time > bild.dauer) {
                ends = bild.ends();
                time -= bild.dauer;
                pos++;
            } else {
                //console.log("Position " + (pos + 1) + ": " + bild.toString());
                bildNameLbl.innerHTML = bild.name;
                bild.update(time, ends);
                break;
            }
        }
    }
=======
class Dance {
    constructor(name, instuctions = []) {
        this.name = name;
        this.bilder = instuctions;
    }

    static load(info) {
        return new Dance(info.name, info.bilder ? info.bilder.map((s) => Instruction.load(s)) : []);
    }

    dauer() {
        return this.bilder.reduce((t, s) => t += s.dauer, 0);
    }

    ends() {
        return this.bilder.length > 0 ? this.bilder.slice(-1)[0].positionen : new Array();
    }

    update(time, ends) {
        let pos = 0;
        let bild = null;
        while(pos < this.bilder.length) {
            bild = this.bilder[pos];
            if(time > bild.dauer) {
                ends = bild.ends();
                time -= bild.dauer;
                pos++;
            } else {
                //console.log("Position " + (pos + 1) + ": " + bild.toString());
                bildNameLbl.innerHTML = bild.name;
                bild.update(time, ends);
                break;
            }
        }
    }
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}