class Tree {
    constructor(ctx, choreo = null, offset = null) {
        this.canvas = ctx.canvas;
        this.ctx = ctx;
        this.root = this.#buildTree(choreo);
        this.offset = offset || new Point(this.canvas.height + 20, 30);

        this.scrollDeltaY = 75;
        this.enable();
    }

    setChoreography(choreo) {
        this.root = this.#buildTree(choreo);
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
        this.boundMouseWheel = this.#handleMouseWheel.bind(this);
        this.boundTouchStart = this.#handleTouchStart.bind(this);
        this.boundTouchMove = this.#handleTouchMove.bind(this);
        this.boundTouchEnd = this.#handleTouchEnd.bind(this);
        this.boundContextMenu = (evt) => evt.preventDefault();
        this.canvas.addEventListener("mousedown", this.boundMouseDown);
        this.canvas.addEventListener("mousemove", this.boundMoveMove);
        this.canvas.addEventListener("mouseup", this.boundMouseUp);
        this.canvas.addEventListener("mousewheel", this.boundMouseWheel);
        this.canvas.addEventListener("touchstart", this.boundTouchStart, { passive : false });
        this.canvas.addEventListener("touchmove", this.boundTouchMove, { passive : false });
        this.canvas.addEventListener("touchend", this.boundTouchEnd, { passive : false });
        this.canvas.addEventListener("contextmenu", this.boundContextMenu);
    }

    #removeEventListeners() {
        this.canvas.removeEventListener("mousedown", this.boundMouseDown);
        this.canvas.removeEventListener("mousemove", this.boundMouseMove);
        this.canvas.removeEventListener("mouseup", this.boundMouseUp);
        this.canvas.removeEventListener("mousewheel", this.boundMouseWheel);
        this.canvas.removeEventListener("touchstart", this.boundTouchStart, { passive : false });
        this.canvas.removeEventListener("touchmove", this.boundTouchMove, { passive : false });
        this.canvas.removeEventListener("touchend", this.boundTouchEnd, { passive : false });
        this.canvas.removeEventListener("contextmenu", this.boundContextMenu);
    }

    #handleMouseDown(evt) {
        if (evt.button == 2) { // right click
            //if (this.selected) {
            //    this.selected = null;
            //} 
            //else 
            if (this.hovered) {
                //this.#removePoint(this.hovered);
                this.#skipTo(this.hovered.data);
            } 
        }
        else if(evt.button == 0) { // left click
            let deltaY = this.scrollDeltaY;
            // Consume Scroll-Up
            if (evt.offsetX > this.canvas.width - 50 && evt.offsetY < 50) {
                this.#scrollTree(- deltaY);
                return;
            }
            // Consume Scroll-Down
            if (evt.offsetX > this.canvas.width - 50 && evt.offsetY > this.canvas.height - 50) {
                this.#scrollTree(deltaY);
                return;
            }

            if (this.hovered) {
                //this.#selectPoint(this.hovered);
                this.dragging = true;
                if (this.hovered.children.length == 0)
                    this.#skipTo(this.hovered.data);
            //    return;
            }
            //this.graph.addPoint(this.mouse);
            this.#selectNode(this.hovered);
            //this.hovered = this.mouse;
        }
    }

    #handleMouseMove(evt) {
        this.mouse = this.getMouse(evt);
        if (this.hovered && this.hovered !== this.selected)
            this.hovered.selected = false;
        this.hovered = this.root.findNodeByPoint(new Point(this.mouse.x, this.mouse.y));
        if (this.hovered)
            this.hovered.selected = true;
    }

    #handleMouseWheel(evt) {
        // Ignore all wheel events left of the tree plane
        if (this.getMouse(evt).x < -20) {
            return;
        }
        this.#scrollTree(evt.deltaY);
    }

    #handleTouchStart(evt) {
        let touch = this.getTouch(evt);
        if (touch.x < this.offset.x - 20) {
            return;
        }
        this.touch = touch;
            
        //evt.preventDefault();
    }

    #handleTouchEnd(evt) {
        this.touch = null;
        //evt.preventDefault();
    }

    #handleTouchMove(evt) {
        // Ignore all wheel events left of the tree plane
        if (this.getTouch(evt).x < this.offset.x - 20) {
            return;
        }
        if (!this.touch) {
            return;
        }
        let touch = this.getTouch(evt);
        let delta = substract(this.touch, touch)
        this.#scrollTree(delta.y);
        this.touch = touch;
        
        evt.preventDefault();
    }

    #scrollTree(deltaY) {
        //console.info("Offset Y:" + this.offset.y + " - Delta Y: " + deltaY);
        this.offset.y -= deltaY;
        this.offset.y = Math.min(50, this.offset.y);
    }

    #selectNode(node) {
        if (this.selected) {
            this.selected.selected = false;
        }
        this.selected = node;
        if (this.selected) {
            this.selected.selected = true;
            this.selected.expand(!this.selected.expanded);
        }
    }

    #skipTo(element) {
        if (element instanceof Choreographie) {
            element = element.dances[0];
        }
        if (element instanceof Dance) {
            element = element.bilder[0];
        }
        console.info(element);

        let startTime = choreo.findBildStartTime(element);
        console.info(startTime);
        skipTo(startTime + 1);
    }

    #buildTree(choreo) {
        let choreoNode = new TreeNode(choreo);
        for (let dance of choreo.dances) {
            let danceNode = new TreeNode(dance, choreoNode);
            choreoNode.addChild(danceNode);
            for (let step of dance.bilder) {
                let stepNode = new TreeNode(step, danceNode);
                danceNode.addChild(stepNode);
            }
            danceNode.expand(true); // Collapse dance nodes by default
        }
        this.hovered = choreoNode; // Hover the root node by default
        this.#selectNode(choreoNode); // Select the root node by default
        choreoNode.expand(true); // Expand the root node by default
        return choreoNode;
    }

    // Calculate mouse position relative to moved tree (w/ offset)
    getMouse(evt) {
        return substract(new Point(evt.offsetX, evt.offsetY), this.offset);
    }

    // Calculate touch position relative to canvas (target)
    getTouch(evt) {
        return new Point(evt.touches[0].clientX - evt.target.offsetLeft, evt.touches[0].clientY - evt.target.offsetTop);
    }

    update(time) {
        let bild = choreo.findBildAt(time);

        let found = this.root.findNodeByData(bild);
        this.#selectNode(found);
    }    

    display() {
        if (!this.root) return;

        this.ctx.save();
        this.ctx.translate(this.offset.x, this.offset.y); // Starting position for the root node
        this.root.draw(ctx);
        this.ctx.restore();

        let buttonFillStyle = "#69f";
        this.ctx.save();
        this.ctx.translate(this.canvas.width - 50, 10);
        // Draw scroller buttons
        this.ctx.beginPath();
        this.ctx.fillStyle = buttonFillStyle;
        this.ctx.shadowColor = "black";
        this.ctx.shadowOffsetX = 1;
        this.ctx.shadowOffsetY = 1;
        this.ctx.roundRect(0, 0, 40, 40, 5);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.fillStyle = "#ffffff";
        this.ctx.moveTo(20, 15);
        this.ctx.lineTo(30, 25);
        this.ctx.lineTo(10, 25);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.restore();

        this.ctx.save();
        this.ctx.translate(this.canvas.width - 50, this.canvas.height - 50);
        // Draw scroller buttons
        this.ctx.beginPath();
        this.ctx.fillStyle = buttonFillStyle;
        this.ctx.shadowColor = "black";
        this.ctx.shadowOffsetX = 1;
        this.ctx.shadowOffsetY = 1;
        this.ctx.roundRect(0, 0, 40, 40, 5);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.fillStyle = "#ffffff";
        this.ctx.moveTo(20, 25);
        this.ctx.lineTo(30, 15);
        this.ctx.lineTo(10, 15);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.restore();
        
    }
}

class TreeNode {
    constructor(data, parent = null, indent = 30, linefeed = 25) {
        this.data = data;
        this.children = [];

        this.indent = indent;
        this.linefeed = linefeed;

        this.icon = new Label("-", 0, 0);
        this.label = new Label(data?.name || data?.title || "Node", 10, 0);
        this.expanded = false;
        this.selected = false;
    }

    addChild(node) {
        this.children.push(node);
        this.icon.text = ">";
    }

    expand(state) {
        this.expanded = state;
        this.icon.text = this.children.length ? (this.expanded ? "<" : ">") : "-";
    }

    findNodeByData(data) {
        if (this.data === data) {
            return this;
        }
        for (let child of this.children) {
            let found = child.findNodeByData(data);
            if (found) return found;
        }
        return null;
    }

    findNodeByPoint(point) {
        // Check if the point is within this node's bounding box
        if (point.x >= -10 && point.x <= 190 && point.y >= -10 && point.y <= 10) {
            return this;
        }

        if (this.expanded) {
            point.x -= this.indent;
            // Check children nodes
            for (let child of this.children) {
                point.y -= this.linefeed;
                let found = child.findNodeByPoint(point);
                if (found) return found;
            }
            point.x += this.indent;
        }

        return null;
    }

    draw(ctx) {
        if (!this.data) return;

        ctx.beginPath();
        ctx.fillStyle = this.selected ? "#cceeff" : "#ffffff";
        ctx.strokeStyle = "#000000";
        ctx.rect(-10, -10, 200, 20);
        ctx.fill();
        //ctx.stroke();

        // Implementation for drawing the node
        this.icon.draw(ctx);
        this.label.draw(ctx, { align: "left" });

        if (this.expanded) {
            ctx.translate(this.indent, 0);
            for (let child of this.children) {
                ctx.translate(0, this.linefeed); // Move down for the next child
                child.draw(ctx);
            }
            ctx.translate(-this.indent, 0); // Move back to the original position after drawing children
        }
    }
}