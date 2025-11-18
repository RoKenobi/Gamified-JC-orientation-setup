/**
 * @class Bookmark
 * @classdesc Generate a bookmark that is linked to a player with schoolID
 * @author @Rin-chan
 */
export default class Bookmark {
    /**
     * Generate a bookmark
     * @constructor
     * @param {string} BookmarkID 
     * @param {string} PersonID 
     * @param {string} SchoolID 
     */
    constructor(BookmarkID, PersonID, SchoolID) {
        this.BookmarkID = BookmarkID;
        this.PersonID = PersonID;
        this.SchoolID = SchoolID;
    }

    /**
     * Get BookmarkID
     * @returns BookmarkID
     */
    getBookmarkID() {
        return this.BookmarkID;
    }

    /**
     * Get PersonID
     * @returns PersonID
     */
    getPersonID() {
        return this.PersonID;
    }

    /**
     * Get SchoolID
     * @returns SchoolID
     */
    getSchoolID() {
        return this.SchoolID;
    }
}