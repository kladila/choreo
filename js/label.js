class Label {
    constructor(text, x, y) {
        this.text = text;
        this.x = x;
        this.y = y;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(1 / 50, 1 / 50);

        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.fillStyle = "black";
        ctx.font = "20px Arial";
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}