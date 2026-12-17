class Couple {
    constructor(name, leader, follower, color, position = new Point(0, 0)) {
        this.name = name;
        leader.setLeader(true);
        this.leader = leader;
        follower.setLeader(false);
        this.follower = follower;
        this.color = color;
        this.position = position;
    }

    static parseFromText(line) {
        // Assume id is the first value in a comma- or tab-separated line
        const parts = line.split(/[;\t]/);
        let id = parts[0] ? parts[0].trim() : "";

        if (id && parts.length >= 5) {
            const [id, leaderName, followerName, name, color] = parts;
            const leader = new Dancer(leaderName.trim(), new Point(0, 0));
            const follower = new Dancer(followerName.trim(), new Point(0, 0));
            return [id, new Couple(name.trim(), leader, follower, color.trim(), new Point(id * 2 - 9, id * 2 - 9))];
        }
        return [null, null];
    }

    static loadFromJSON(info) {
        let leader = new Dancer(info.leader.name);
        let follower = new Dancer(info.follower.name);
        return new Couple(info.name, leader, follower, info.color, info.position ? Point.load(info.position) : null);
    }

    draw(ctx) {

        if(!this.position) {
            // Draw couples as leader/follower double
            //ctx.translate(-20, 0);
            this.leader.draw(ctx, this.color);
            //ctx.translate(40, 0);
            this.follower.draw(ctx, this.color);
            return;
        }
        ctx.save();

        
        ctx.translate(this.position.x, this.position.y);
        ctx.scale(1/50, 1/50);
        
        // Draw couples as leader/follower double
        //ctx.translate(-20, 0);
        //this.leader.draw(ctx, this.color);
        //ctx.translate(40, 0);
        //this.follower.draw(ctx, this.color);

        // Draw couples as semi-circles
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, 2 * Math.PI);
        ctx.fillStyle = "lightblue"; //"black";
        ctx.fill();
        /*ctx.beginPath();
        ctx.arc(0, 0, 20, Math.PI, 2 * Math.PI);
        ctx.fillStyle = "lightblue";
        ctx.fill();*/

        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, 2 * Math.PI);
        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.restore();
    }
}