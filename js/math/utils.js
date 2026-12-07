<<<<<<< HEAD
function getNearestPoint(loc, points, threshold = Number.MAX_SAFE_INTEGER) {
    let minDist = threshold;
    let nearest = null;
    for (const point of points) {
        const dist = distance(point, loc);
        if (dist < minDist) {
            minDist = dist;
            nearest = point;
        }
    }
    return nearest;
}

function distance(p1, p2) {
    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}

function add(p1, p2) {
    return new Point(p1.x + p2.x, p1.y + p2.y);
}

function substract(p1, p2) {
    return new Point(p1.x - p2.x, p1.y - p2.y);
}

function interpolate(p1, p2, t) {
    return new Point(p1.x - (p1.x - p2.x) * t, p1.y - (p1.y - p2.y) * t);
=======
function getNearestPoint(loc, points, threshold = Number.MAX_SAFE_INTEGER) {
    let minDist = threshold;
    let nearest = null;
    for (const point of points) {
        const dist = distance(point, loc);
        if (dist < minDist) {
            minDist = dist;
            nearest = point;
        }
    }
    return nearest;
}

function distance(p1, p2) {
    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}

function add(p1, p2) {
    return new Point(p1.x + p2.x, p1.y + p2.y);
}

function substract(p1, p2) {
    return new Point(p1.x - p2.x, p1.y - p2.y);
}

function interpolate(p1, p2, t) {
    return new Point(p1.x - (p1.x - p2.x) * t, p1.y - (p1.y - p2.y) * t);
>>>>>>> f1b2186920bd7a5783c9475651465ff8168abafc
}