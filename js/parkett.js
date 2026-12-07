<<<<<<< HEAD
class Parkett {
    constructor() {

        var v1 = new Line(new Point(0, -7.5), new Point(0, 7.5));
        var v2 = new Line(new Point(2, -7.5), new Point(2, 7.5));
        var v3 = new Line(new Point(4, -7.5), new Point(4, 7.5));
        var v4 = new Line(new Point(6, -7.5), new Point(6, 7.5));
        var v5 = new Line(new Point(-6, -7.5), new Point(-6, 7.5));
        var v6 = new Line(new Point(-4, -7.5), new Point(-4, 7.5));
        var v7 = new Line(new Point(-2, -7.5), new Point(-2, 7.5));
        var h1 = new Line(new Point(-7.5, 0), new Point(7.5, 0));
        var h2 = new Line(new Point(-7.5, 2), new Point(7.5, 2));
        var h3 = new Line(new Point(-7.5, 4), new Point(7.5, 4));
        var h4 = new Line(new Point(-7.5, 6), new Point(7.5, 6));
        var h5 = new Line(new Point(-7.5, -2), new Point(7.5, -2));
        var h6 = new Line(new Point(-7.5, -4), new Point(7.5, -4));
        var h7 = new Line(new Point(-7.5, -6), new Point(7.5, -6));
        this.lines = [v1, v2, v3, v4, v5, v6, v7, h1, h2, h3, h4, h5, h6, h7];

        this.labels = [];
        for (var n = -7; n <=7; n += 1) {
            this.labels.push(new Label(n, -8.5, n));
            this.labels.push(new Label(n, 8.5, n));
            this.labels.push(new Label(n, n, -8.5));
            this.labels.push(new Label(n, n, 8.5));
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.fillStyle = "#fc0";
        ctx.rect(-8, -8, 16, 16); // Flaeche von 16 x 16 Meter
        ctx.fill();

        for(var label of this.labels) {
            label.draw(ctx);
        }

        for(var l of this.lines) {
            l.draw(ctx, 0.02, "#c60");
        }
    }
=======
class Parkett {
    constructor() {

        var v1 = new Line(new Point(0, -7.5), new Point(0, 7.5));
        var v2 = new Line(new Point(2, -7.5), new Point(2, 7.5));
        var v3 = new Line(new Point(4, -7.5), new Point(4, 7.5));
        var v4 = new Line(new Point(6, -7.5), new Point(6, 7.5));
        var v5 = new Line(new Point(-6, -7.5), new Point(-6, 7.5));
        var v6 = new Line(new Point(-4, -7.5), new Point(-4, 7.5));
        var v7 = new Line(new Point(-2, -7.5), new Point(-2, 7.5));
        var h1 = new Line(new Point(-7.5, 0), new Point(7.5, 0));
        var h2 = new Line(new Point(-7.5, 2), new Point(7.5, 2));
        var h3 = new Line(new Point(-7.5, 4), new Point(7.5, 4));
        var h4 = new Line(new Point(-7.5, 6), new Point(7.5, 6));
        var h5 = new Line(new Point(-7.5, -2), new Point(7.5, -2));
        var h6 = new Line(new Point(-7.5, -4), new Point(7.5, -4));
        var h7 = new Line(new Point(-7.5, -6), new Point(7.5, -6));
        this.lines = [v1, v2, v3, v4, v5, v6, v7, h1, h2, h3, h4, h5, h6, h7];

        this.labels = [];
        for (var n = -7; n <=7; n += 1) {
            this.labels.push(new Label(n, -8.5, n));
            this.labels.push(new Label(n, 8.5, n));
            this.labels.push(new Label(n, n, -8.5));
            this.labels.push(new Label(n, n, 8.5));
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.fillStyle = "#fc0";
        ctx.rect(-8, -8, 16, 16); // Flaeche von 16 x 16 Meter
        ctx.fill();

        for(var label of this.labels) {
            label.draw(ctx);
        }

        for(var l of this.lines) {
            l.draw(ctx, 0.02, "#c60");
        }
    }
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}