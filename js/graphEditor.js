class GraphEditor {
    constructor(viewport, graph) {
        this.viewport = viewport;
        this.canvas = viewport.canvas;
        this.graph = graph;

        this.ctx = this.canvas.getContext("2d");

        this.selected = null;
        this.hovered = null;
        this.dragging = false;
        this.mouse = null;

        this.enabled = false;
    }

    enable() {
        this.enabled = true;
        this.#addEventListeners();
    }

    disable() {
        this.enabled = false;
        this.#removeEventListeners();
        this.selected = null;
        this.hovered = null;
    }

    #addEventListeners() {
        this.boundMouseDown = this.#handleMouseDown.bind(this);
        this.boundMoveMove = this.#handleMouseMove.bind(this);
        this.boundMouseUp = () => this.dragging = false;
        this.boundContextMenu = (evt) => evt.preventDefault();
        this.canvas.addEventListener("mousedown", this.boundMouseDown);
        this.canvas.addEventListener("mousemove", this.boundMoveMove);
        this.canvas.addEventListener("mouseup", this.boundMouseUp);
        this.canvas.addEventListener("contextmenu", this.boundContextMenu);
    }

    #removeEventListeners() {
        this.canvas.removeEventListener("mousedown", this.boundMouseDown);
        this.canvas.removeEventListener("mousemove", this.boundMouseMove);
        this.canvas.removeEventListener("mouseup", this.boundMouseUp);
        this.canvas.removeEventListener("contextmenu", this.boundContextMenu);
    }

    #handleMouseDown(evt) {
        if (evt.button == 2) { // right click
            if (this.selected) {
                this.selected = null;
            } 
            else if (this.hovered) {
                this.#removePoint(this.hovered);
            } 
        }
        else if(evt.button == 0) { // left click
            if (this.hovered) {
                this.#selectPoint(this.hovered);
                this.dragging = true;
                return;
            }
            if (this.mouse) {
                this.graph.addPoint(this.mouse);
                this.#selectPoint(this.mouse);
                this.hovered = this.mouse;
            }
        }
    }

    #selectPoint(point) {
        if (this.selected) {
            this.graph.tryAddSegment(new Segment(this.selected, point));
        }
        this.selected = point;
    }

    #removePoint(point) {
        graph.removePoint(point);
        this.hovered = null;   
        if (this.selected == point) {
            this.selected = null;
        }
    }

    #handleMouseMove(evt) {
        this.mouse = this.viewport.getMouse(evt);
        this.hovered = getNearestPoint(this.mouse, this.graph.points, 0.3);
        if (this.dragging == true) {
            this.selected.x = this.mouse.x;
            this.selected.y = this.mouse.y;
        }
    }

    display() {
        if (!this.enabled) {
            return;
        }
        this.ctx.globalAlpha = 0.3;

        this.graph.draw(this.ctx);
        if (this.hovered) {
            this.hovered.draw(this.ctx, { fill: true });
            this.ctx.globalAlpha = 0.8;

            // Draw a white rectangle behind the label for better visibility
            this.ctx.beginPath();
            this.ctx.fillStyle = "white";
            this.ctx.rect(this.hovered.x + 0.3, this.hovered.y - 0.7, 2.5, 0.6);
            this.ctx.fill();

            new Label(`[${this.hovered.x.toFixed(2)}, ${this.hovered.y.toFixed(2)}]`, this.hovered.x + 0.4, this.hovered.y - 0.4).draw(this.ctx, { scale: {x: 0.02, y: 0.02}, align: "left" });
            this.ctx.globalAlpha = 0.3;
        }
        if (this.selected) {
            const intent = this.hovered ? this.hovered : this.mouse;
            if (intent) {
                new Segment(this.selected, intent).draw(this.ctx, { dash: [.3, .3] });
                this.selected.draw(this.ctx, { outline: true });
            }
        }

        this.ctx.globalAlpha = 1.0;
    }
}