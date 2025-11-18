import Person from "./Person.js";
import Bookmark from "./Bookmark.js";
import playerFileJson from '../data/file/Player.json' with { type: 'json' };

/**
 * @class Player
 * @memberof Person
 * @classdesc Generate an Player
 * @author @Rin-chan and @NKay15
 */
export default class Player extends Person {
    /**
     * @constructor
     * @param {string} PersonID 
     * @param {string} Name 
     * @param {string} gender 
     */
    constructor(PersonID, Name, gender) {
        super(PersonID, Name, gender, playerFileJson[gender].IdleAni);
        this.BookmarkSchools = new Array();
        this.LeftMoveAsset = playerFileJson[gender].LeftAni;
        this.RightMoveAsset = playerFileJson[gender].RightAni;
        this.UpMoveAsset = playerFileJson[gender].UpAni;
        this.DownMoveAsset = playerFileJson[gender].DownAni;
    }

    /**
     * Add a bookmark
     * @param {string} BookmarkID 
     * @param {string} SchoolID 
     */
    addBookmarkSchools(BookmarkID, SchoolID) {
        this.BookmarkSchools.push(new Bookmark(BookmarkID, super.getPersonID(), SchoolID));
    }

    /**
     * Get all bookmarks
     * @returns Array of Bookmarks
     */
    getBookmarkSchools() {
        return this.BookmarkSchools;
    }

    /**
     * Find if value matches schoolID
     * @param {string} Value 
     * @param {string} SchoolID 
     * @returns {boolean}
     */
    findIndex(Value, SchoolID) {
        return Value == SchoolID;
    }

    /**
     * Remove bookmark by schoolID
     * @param {string} SchoolID 
     */
    removeBookmark(SchoolID) {
        var bookmarkIndex = -1;
        for(var x=0; x<this.BookmarkSchools.length; x++) {
            if(this.BookmarkSchools[x].getBookmarkID() == SchoolID) {
                bookmarkIndex = x;
                break;
            }
        }
        if (bookmarkIndex !== -1) {
            this.BookmarkSchools.splice(bookmarkIndex, 1);
        }
    }

    /**
     * Remove all bookmarks
     */
    removeAllBookmark() {
        this.BookmarkSchools = new Array();
    }

    /**
     * Set left movement asset
     * @param {string} LeftMoveAsset 
     */
    setLeftMoveAsset(LeftMoveAsset) {
        this.LeftMoveAsset = LeftMoveAsset;
    }

    /**
     * Get left movement asset
     * @returns LeftMoveAsset
     */
    getLeftMoveAsset() {
        return this.LeftMoveAsset;
    }

    /**
     * Set right movement asset
     * @param {string} RightMoveAsset 
     */
    setRightMoveAsset(RightMoveAsset) {
        this.RightMoveAsset = RightMoveAsset;
    }

    /**
     * Get right movement asset
     * @returns RightMoveAsset
     */
    getRightMoveAsset() {
        return this.RightMoveAsset;
    }

    /**
     * Set up movement asset
     * @param {string} UpMoveAsset 
     */
    setUpMoveAsset(UpMoveAsset) {
        this.UpMoveAsset = UpMoveAsset;
    }

    /**
     * Get up movement asset
     * @returns UpMoveAsset
     */
    getUpMoveAsset() {
        return this.UpMoveAsset;
    }

    /**
     * Set down movement asset
     * @param {string} DownMoveAsset 
     */
    setDownMoveAsset(DownMoveAsset) {
        this.DownMoveAsset = DownMoveAsset;
    }

    /**
     * Get down movement asset
     * @returns DownMoveAsset
     */
    getDownMoveAsset() {
        return this.DownMoveAsset;
    }

    /**
     * Perform a movement moving left
     * @returns LeftMoveAsset or null
     * @deprecated
     */
    doMoveLeft() {
        // If there is no left movement animation
        if (this.getLeftMoveAsset() == "" || this.getLeftMoveAsset() == null) {
            return;
        }
    }

    /**
     * Perform a movement moving right
     * @returns RightMoveAsset or null
     * @deprecated
     */
    doMoveRight() {
        // If there is no right movement animation
        if (this.getRightMoveAsset() == "" || this.getRightMoveAsset() == null) {
            return;
        }
    }

    /**
     * Perform a movement moving up
     * @returns UpMoveAsset or null
     * @deprecated
     */
    doMoveUp() {
        // If there is no up movement animation
        if (this.getUpMoveAsset() == "" || this.getUpMoveAsset() == null) {
            return;
        }
    }

    /**
     * Perform a movement moving down
     * @returns DownMoveAsset or null
     * @deprecated
     */
    doMoveDown() {
        // If there is no down movement animation
        if (this.getDownMoveAsset() == "" || this.getDownMoveAsset() == null) {
            return;
        }
    }

    /**
     * Perform an action
     * @deprecated
     */
    doAction() {

    }

    
}