<<<<<<< HEAD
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
           const paarId = pos.id ? pos.id : posCount++;
            if(ends) {
                let endPos = ends.find((pos) => (pos.id == paarId));
                if (endPos) {
                    paare.get(paarId).position = interpolate(endPos.end, pos.end, time / this.dauer);
                }
            }
        }
    }

    toString() {
        return this.name + " -> " + this.positionen.reduce((out, p) => out += "<" + p.id + " [" + paare.get(p.id).color + "],x:" + p.end.x + ",y:" + p.end.y + ">", "")
    }
=======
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
           const paarId = pos.id ? pos.id : posCount++;
            if(ends) {
                let endPos = ends.find((pos) => (pos.id == paarId));
                if (endPos) {
                    paare.get(paarId).position = interpolate(endPos.end, pos.end, time / this.dauer);
                }
            }
        }
    }

    toString() {
        return this.name + " -> " + this.positionen.reduce((out, p) => out += "<" + p.id + " [" + paare.get(p.id).color + "],x:" + p.end.x + ",y:" + p.end.y + ">", "")
    }
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}