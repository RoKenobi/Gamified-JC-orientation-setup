export default class MapObj {
    /**
     * Constructor of map objects
     * @param {String} ObjID 
     */
    constructor(ObjID) {
        this.ObjID = ObjID;
        this.XAxis = 0;
        this.YAxis = 0;
        this.XPos = 0;
        this.YPos = 0;
        this.dx = 18;
        this.dy = 18;
    }

    // ObjID should not be changed after initialization
    /**
     * Get ObjID
     * @returns id of object
     */
    getID() {
        return this.ObjID;
    }

    /**
     * Set XAxis
     * @param {Number} XAxis X axis value of object to be set
     */
    setXAxis(XAxis) {
        if (XAxis<0) {
            this.XAxis = 0
        }
        else if (XAxis>80) {
            this.XAxis = 80
        }
        else {
            this.XAxis = XAxis;
        }
    }

    /**
     * Get XAxis
     * @returns returns x axis value of objects
     */
    getXAxis() {
        return this.XAxis;
    }

    /**
     * Set YAxis
     * @param {Number} YAxis Y axis value of object to be set
     */
    setYAxis(YAxis) {
        if (YAxis<0) {
            this.YAxis = 0;
        }
        else if (YAxis>80) {
            this.YAxis = 80
        }
        else {
            this.YAxis = YAxis;
        }
    }

    /**
     * Get YAxis
     * @returns returns y axis value of objects
     */
    getYAxis() {
        return this.YAxis;
    }

    /**
     * Set X position of objects
     * @param {Number} XPos an interger of the grid x position of the object
     * @param {Number} width width of screen area of play
     */
    setXPos(XPos, width) {
        if (XPos<0) {
            this.XPos = 0
        }
        else if (XPos>16) {
            this.XPos = 16
        }
        else {
            this.XPos = XPos;
        }
        this.XAxis = this.XPos * width / this.dx;
    }

    /**
     * Get XPos
     * @returns returns grid x position value of objects
     */
    getXPos() {
        return this.XPos;
    }

    /**
     * Set Y position of objects
     * @param {Number} YPos an interger of the grid y position of the object
     * @param {Number} height height of screen area of play
     */
    setYPos(YPos, height) {
        if (YPos<0) {
            this.YAxis = 0;
        }
        else if (YPos>14) {
            this.YPos = 14
        }
        else {
            this.YPos = YPos;
        }

        this.YAxis = this.YPos * height / this.dy;
    }

    /**
     * Get YPos
     * @returns returns grid y position value of objects
     */
    getYPos() {
        return this.YPos;
    }

    /**
     * update the axis of objects
     * @param {Number} height height of screen area of play
     * @param {Number} width weight of screen area of play
     */
    updateAxis(height, width) {
        this.XAxis = this.XPos * width / this.dx;
        this.YAxis = this.YPos * height / this.dy;
    }
}