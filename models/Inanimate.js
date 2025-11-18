import MapObj from "./MapObj.js";

import objFileJson from '../data/file/Inanimate.json' with { type: 'json' };

export default class Inamimate extends MapObj {
    constructor(ObjID) {
        super(ObjID);
        this.IdleAsset = objFileJson[ObjID].image;
        super.XPos = objFileJson[ObjID].x;
        super.YPos = objFileJson[ObjID].y;
    }

    // Set idle asset file location
    setIdle(IdleAsset) {
        this.IdleAsset = IdleAsset;
    }

    // Get idle assset file location
    getIdle() {
        return this.IdleAsset;
    }

}