/**
 * @class Message
 * @classdesc Generate a Message with text
 * @author @Rin-chan
 */
export default class Message {
    /**
     * @constructor
     * @param {string} MessageID 
     * @param {string} Data 
     */
    constructor(MessageID, Data) {
        this.MessageID = MessageID;
        this.Data = Data;
    }

    /**
     * Get MessageID
     * @returns MessageID
     */
    getMessageID() {
        return this.MessageID;
    }

    /**
     * Get Text Data
     * @returns Data
     */
    getData() {
        return this.Data;
    }

    /**
     * Set Text Data
     * @param {string} Data 
     */
    setData(Data) {
        this.Data = Data;
    }
}