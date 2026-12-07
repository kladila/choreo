<<<<<<< HEAD
class Viewport {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.zoom = Math.min(canvas.width, canvas.height) / 18;
        this.offset = new Point(9, 9);
    }

    getMouse(evt) {
        return new Point(
            evt.offsetX / this.zoom - this.offset.x,
            evt.offsetY / this.zoom - this.offset.y
        );
    }
=======
class Viewport {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.zoom = Math.min(canvas.width, canvas.height) / 18;
        this.offset = new Point(9, 9);
    }

    getMouse(evt) {
        return new Point(
            evt.offsetX / this.zoom - this.offset.x,
            evt.offsetY / this.zoom - this.offset.y
        );
    }
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}