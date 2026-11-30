class Player {
    constructor(choreo) {
        this.choreo = choreo;
    }

    enable() {

    }

    disable() {
        if(this.choreo) {
            this.choreo.stop();
        }
    }
}