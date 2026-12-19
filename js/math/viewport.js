// Viewport class for handling canvas rendering and mouse position mapping
class Viewport {
    constructor(canvas, seitenlaenge = 18) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.zoom = Math.min(canvas.width, canvas.height) / seitenlaenge; // 18m = 9m + 9m
        this.offset = new Point(seitenlaenge / 2, seitenlaenge / 2); 
    }

    getMouse(evt) {
        return new Point(
            evt.offsetX / this.zoom - this.offset.x,
            evt.offsetY / this.zoom - this.offset.y
        );
    }
}