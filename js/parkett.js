class Parkett {
    constructor() {

        let v1_1 = new Line(new Point(0, -7.5), new Point(0, -2));
        let v1_2 = new Line(new Point(0, 2), new Point(0, 7.5));
        let v2 = new Line(new Point(2, -7.5), new Point(2, 7.5));
        let v3 = new Line(new Point(4, -7.5), new Point(4, 7.5));
        let v4 = new Line(new Point(6, -7.5), new Point(6, 7.5));
        let v5 = new Line(new Point(-6, -7.5), new Point(-6, 7.5));
        let v6 = new Line(new Point(-4, -7.5), new Point(-4, 7.5));
        let v7 = new Line(new Point(-2, -7.5), new Point(-2, 7.5));
        let h1_1 = new Line(new Point(-7.5, 0), new Point(-2, 0));
        let h1_2 = new Line(new Point(2, 0), new Point(7.5, 0));
        let h2 = new Line(new Point(-7.5, 2), new Point(7.5, 2));
        let h3 = new Line(new Point(-7.5, 4), new Point(7.5, 4));
        let h4 = new Line(new Point(-7.5, 6), new Point(7.5, 6));
        let h5 = new Line(new Point(-7.5, -2), new Point(7.5, -2));
        let h6 = new Line(new Point(-7.5, -4), new Point(7.5, -4));
        let h7 = new Line(new Point(-7.5, -6), new Point(7.5, -6));
        this.lines = [v1_1, v1_2, v2, v3, v4, v5, v6, v7, h1_1, h1_2, h2, h3, h4, h5, h6, h7    ];

        this.labels = [];
        for (let n = -7; n <=7; n += 1) {
            this.labels.push(new Label(n, -8.5, n));
            this.labels.push(new Label(n, 8.5, n));
            this.labels.push(new Label(n, n, -8.5));
            this.labels.push(new Label(n, n, 8.5));
        }
    }

    draw(ctx, { size = 16, color = "#fc0", lineWidth = 0.02, lineColor = "#c60" } = {}) {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.rect(size / -2, size / -2, size, size); // Flaeche von 16 x 16 Meter
        ctx.fill();

        for(let label of this.labels) {
            label.draw(ctx, { scale: {x: 1 / 50, y: 1 / 50} });
        }

        for(let l of this.lines) {
            l.draw(ctx, lineWidth, lineColor);
        }

        ctx.beginPath();
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = lineColor;
        ctx.arc(0, 0, size / 8, 0, 2 * Math.PI);
        ctx.stroke();
    }
}