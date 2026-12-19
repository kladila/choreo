class Dance {
    constructor(name, instuctions = []) {
        this.name = name;
        this.bilder = instuctions;
    }

    static load(info) {
        return new Dance(info.name, info.bilder ? info.bilder.map((s) => Bild.load(s)) : []);
    }

    dauer() {
        return this.bilder.reduce((t, s) => t += s.dauer, 0);
    }

    ends() {
        return this.bilder.length > 0 ? this.bilder.slice(-1)[0].positionen : new Array();
    }

    update(now, prevEnds) {
        let [bild, time, ends] = this.getBildAt(now, prevEnds);
        if (bild) {
            //console.log("Position " + (pos + 1) + ": " + bild.toString());
            bildNameLbl.innerHTML = bild.name;
            bild.update(time, ends);
        }
        return bild;
    }   

    getBildAt(time, ends) {
        let pos = 0;
        let bild = null;
        while(pos < this.bilder.length) {
            bild = this.bilder[pos];
            if(time > bild.dauer) {
                ends = bild.ends(); // TBD: Vielleicht die Endpositionen aktualisieren statt sie zu überschreiben
                time -= bild.dauer;
                pos++;
            } else {
                return [bild, time, ends];
            }
        }
        return [null, 0, null];
    }
}