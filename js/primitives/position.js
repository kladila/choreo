<<<<<<< HEAD
class Position {
    constructor(paarId, x, y, figur = "") {
        this.id = paarId,
        this.end = new Point(x, y);
        this.figur = figur;
    }

    static load(info) {
        return info.end ? new Position(info.id, info.end.x, info.end.y, info.figur) : new Position(info.id, info.x, info.y, info.figur);
    }
=======
class Position {
    constructor(paarId, x, y, figur = "") {
        this.id = paarId,
        this.end = new Point(x, y);
        this.figur = figur;
    }

    static load(info) {
        return info.end ? new Position(info.id, info.end.x, info.end.y, info.figur) : new Position(info.id, info.x, info.y, info.figur);
    }
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}