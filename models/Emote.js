/**
 * @class Emote
 * @classdesc Generate a emote that is linked to the player. Pops up above the player's head
 * @author @Rin-chan
 */
export default class Emote {
    /**
     * @constructor
     * @param {string} EmoteID 
     * @param {string} PersonID 
     */
    constructor(EmoteID, PersonID) {
        this.EmoteID = EmoteID;
        this.PersonID = PersonID;
        this.EmoteAsset = "";
    }

    /**
     * Get EmoteID
     * @returns EmoteID
     */
    getEmoteID() {
        return this.EmoteID;
    }

    /**
     * Get PersonID
     * @returns PersonID
     */
    getPersonID() {
        return this.PersonID;
    }

    /**
     * Get Emote asset file location
     * @returns EmoteAsset
     */
    getEmoteAsset() {
        return this.EmoteAsset;
    }

    /**
     * Set Emote asset file location
     * @param {string} EmoteAsset 
     */
    setEmoteAsset(EmoteAsset) {
        this.EmoteAsset = EmoteAsset;
    }
}