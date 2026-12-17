class Dancer {
    constructor(name, position) {
        this.name = name;
        this.position = position;
    }

    draw(ctx, color = "white") {
        ctx.save();

        let pos = this.position ? this.position : new Point(0, 0);
        ctx.translate(pos.x, pos.y);
        ctx.scale(1/50, 1/50);
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, 2 * Math.PI);
        ctx.fillStyle = this.isLeader ? "grey" : "red";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();

        ctx.restore();
    }

    setLeader(isLeader) {
        this.isLeader = isLeader;
    }
}