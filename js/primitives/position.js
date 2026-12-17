class Position {
    constructor(paarId, x, y, figur = "") {
        this.id = paarId,
        this.end = new Point(x, y);
        this.figur = figur;
    }

    static load(info) {
        return info.end ? new Position(info.id, info.end.x, info.end.y, info.figur) : new Position(info.id, info.x, info.y, info.figur);
    }

    static save(position) {
        return {
            id: position.id,
            x: position.end.x,
            y: position.end.y,
            figur: position.figur.length > 0 ? position.figur : undefined
        };
    }
}