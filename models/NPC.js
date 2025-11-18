import Person from "./Person.js";
import Message from './Message.js';
import npcFileJson from '../data/file/NPC.json' with { type: 'json' };

/**
 * @class NPC
 * @memberof Person
 * @classdesc Generate an NPC with fixed messages
 * @author @Rin-chan and @NKay15
 */
export default class NPC extends Person {
    /**
     * @constructor
     * @param {string} PersonID 
     * @param {string} Name 
     */
    constructor(PersonID, Name) {
        super(PersonID, Name, "none", npcFileJson[PersonID].IdleAni);
        this.Messages = new Array();
        super.XPos = npcFileJson[PersonID].x;
        super.YPos = npcFileJson[PersonID].y;
    }

    /**
     * Add a message
     * @param {string} MessageID 
     * @param {string} Data 
     */
    addMessage(MessageID, Data) {
        this.Messages.push(new Message(MessageID, Data));
    }

    /**
     * Get all messages
     * @returns Array of Message
     */
    getMessages() {
        return this.Messages;
    }

   
    /**
     * Find if value matches messageID
     * @param {string} Value 
     * @param {string} MessageID 
     * @returns {boolean}
     */
    findIndex(Value, MessageID) {
        return Value == MessageID;
    }

    /**
     * Remove specific message by ID
     * @param {string} MessageID 
     */
    removeMessage(MessageID) {
        var messageIndex = -1;
        for(var x=0; x<this.Messages.length; x++) {
            if(this.Messages[x].getMessageID() == MessageID) {
                messageIndex = x;
                break;
            }
        }
        if (messageIndex !== -1) {
            this.Messages.splice(messageIndex, 1);
        }
    }

    /**
     * Remove all messages
     */
    removeAllMessages() {
        this.Messages = new Array();
    }
}