<<<<<<< HEAD
class Couple {
    constructor(name, leader, follower, color) {
        this.name = name;
        leader.setLeader(true);
        this.leader = leader;
        follower.setLeader(false);
        this.follower = follower;
        this.color = color;
        this.position = new Point(-8, -8);
    }

    draw(ctx) {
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
        ctx.arc(0, 0, 20, 0, 2*Math.PI);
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
=======
class Couple {
    constructor(name, leader, follower, color) {
        this.name = name;
        leader.setLeader(true);
        this.leader = leader;
        follower.setLeader(false);
        this.follower = follower;
        this.color = color;
        this.position = new Point(-8, -8);
    }

    draw(ctx) {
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
        ctx.arc(0, 0, 20, 0, 2*Math.PI);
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
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}