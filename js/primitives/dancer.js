class Dancer {
    constructor(name, position) {
        this.name = name;
        this.pos = position;
    }

    draw(ctx, color = "white") {
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, 2 * Math.PI);
        ctx.fillStyle = this.isLeader ? "black" : "lightblue";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
    }

    setLeader(isLeader) {
        this.isLeader = isLeader;
    }
}