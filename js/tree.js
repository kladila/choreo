class Tree {
    constructor(ctx, choreo = null) {
        this.ctx = ctx;
        this.root = this.#buildTree(choreo);
    }

    setChoreography(choreo) {
        this.root = this.#buildTree(choreo);
    }

    #buildTree(choreo) {
        let choreoNode = new TreeNode(choreo);
        for (let dance of choreo.dances) {
            let danceNode = new TreeNode(dance, choreoNode);
            choreoNode.children.push(danceNode);
            for (let step of dance.bilder) {
                let stepNode = new TreeNode(step, danceNode);
                danceNode.children.push(stepNode);
            }
        }
        choreoNode.expanded = true; // Expand the root node by default
        choreoNode.selected = true; // Select the root node by default
        return choreoNode;
    }

    display() {
        if (!this.root) return;

        this.ctx.save();
        this.ctx.translate(620, 50); // Starting position for the root node
        this.root.draw(ctx);
        this.ctx.restore();
    }
}

class TreeNode {
    constructor(data, parent = null) {
        this.data = data;
        this.children = [];

        this.icon = new Label(">", 0, 0);
        this.label = new Label(data?.name || data?.title || "Node", 10, 0);
        this.expanded = false;
        this.selected = false;
    }

    draw(ctx) {
        if (!this.data) return;

        ctx.beginPath();
        ctx.fillStyle = this.selected ? "#cceeff" : "#ffffff";
        ctx.strokeStyle = "#000000";
        ctx.rect(-5, -10, 200, 20);
        ctx.fill();
        //ctx.stroke();

        // Implementation for drawing the node
        this.icon.draw(ctx);
        this.label.draw(ctx, { align: "left" });

        if (this.expanded) {
            ctx.translate(30, 0);
            for (let child of this.children) {
                ctx.translate(0, 25); // Move down for the next child
                child.draw(ctx);
            }
            ctx.translate(-30, 0); // Move back to the original position after drawing children
        }
    }
}