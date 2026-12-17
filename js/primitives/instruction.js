class Instruction {
    constructor(name, positionen, dauer = 1.0) {
        this.name = name;
        this.positionen = positionen;
        this.dauer = dauer;
    }

    static load(info) {
        return new Instruction(info.name, info.positionen.map((p) => Position.load(p)), info.dauer);
    }

    ends() {
        return new Array(...this.positionen);
    }

    update(time, ends) {
        let posCount = 0;
        for(let pos of this.positionen) {
           const id = pos.id ? pos.id : posCount++;
            if(ends) {
                // Bewegung für das Paar interpolieren, wenn es in den Endpositionen vorhanden ist
                let endPos = ends.find((pos) => (pos.id == id));
                if (endPos) {
                    paare.get(id).position = interpolate(endPos.end, pos.end, time / this.dauer);
                } else {
                    if (id.startsWith("p")) {
                        // Wenn das Paar nicht in den Endpositionen vorhanden ist, bleibt es an seiner aktuellen Position
                        // ggf. Vereinigung 
                        let herrId = "h" + id[1];
                        let dameId = "d" + id[1];
                        let herrPos = ends.find((pos) => (pos.id == herrId));
                        let damePos = ends.find((pos) => (pos.id == dameId));
                        paare.get(herrId).position = herrPos ? interpolate(herrPos.end, pos.end, time / this.dauer) : null;
                        paare.get(dameId).position = damePos ? interpolate(damePos.end, pos.end, time / this.dauer) : null;
                        if (herrPos || damePos) {
                            paare.get(id).position = null;
                        } else {
                            paare.get(id).position = pos.end;
                        }
                    } else {
                        // Damen oder Herren Anweisung 
                        let paarId = "p" + id[1];
                        let endPos = ends.find((pos) => (pos.id == paarId));

                        // Wenn das Paar nicht in den Endpositionen vorhanden ist, bleibt es an seiner aktuellen Position
                        paare.get(paarId).position = null;
                        paare.get(id).position = interpolate(endPos.end, pos.end, time / this.dauer);
                    }
                }
            }
        }
    }

    toString() {
        return this.name + " -> " + this.positionen.reduce((out, p) => out += "<" + p.id + " [" + paare.get(p.id).color + "],x:" + p.end.x + ",y:" + p.end.y + ">", "")
    }
}