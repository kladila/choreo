class Label {
    constructor(text, x, y) {
        this.text = text;
        this.x = x;
        this.y = y;
    }

    draw(ctx, { align = "center", scale = {x: 1, y: 1} } = {}) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(scale.x, scale.y);

        ctx.textBaseline = "middle";
        ctx.textAlign = align;
        ctx.fillStyle = "black";
        ctx.font = "20px Arial";
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}