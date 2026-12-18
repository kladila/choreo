class Point {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    static load(data) {
        if (!data || typeof data.x !== "number" || typeof data.y !== "number") {
            throw new Error("Invalid data for Point: " + JSON.stringify(data));
        }
        return new Point(data.x, data.y);
    }

    equals(point) {
        return this.x == point.x && this.y == point.y;
    }

    draw(ctx, { size = .5, color = "black", outline = false, fill = false } = {}) {
        const rad = size / 2;
        ctx.beginPath();
        ctx.fillStyle = color;
        if (this.start) {
            ctx.rect(this.x - rad, this.y - rad, size, size);
        } else {
            ctx.arc(this.x, this.y, rad, 0, Math.PI * 2);
        }
        ctx.fill();
        if (outline) {
            ctx.beginPath();
            ctx.lineWidth = 0.05;
            ctx.strokeStyle = "yellow";
            ctx.arc(this.x, this.y, rad * 0.6, 0, Math.PI * 2);
            ctx.stroke();
        }
        if (fill) {
            ctx.beginPath();
            ctx.fillStyle = "yellow";
            ctx.arc(this.x, this.y, rad * 0.4, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}