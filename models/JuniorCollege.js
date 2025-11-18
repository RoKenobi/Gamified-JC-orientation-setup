import School from "./School.js";
import TypeOfSchool from '../utils/TypeOfSchool.js';

/**
 * @class JuniorCollege
 * @memberof School
 * @classdesc Generate a Junior College object from School
 * @author @Rin-chan
 */
export default class JuniorCollege extends School {
    /**
     * @constructor
     * @param {string} LocationID 
     * @param {string} SchoolID 
     * @param {string} Name 
     * @param {number} YearCreated 
     * @param {TypeOfSchool} TypeOfSchool 
     * @param {string} Affiliation 
     */
    constructor(LocationID, SchoolID, Name, YearCreated, TypeOfSchool, Affiliation) {
        super(LocationID, SchoolID, Name, YearCreated, TypeOfSchool, Affiliation)
        this.ScienceCutOffPoint = -1;
        this.ArtCutOffPoint = -1;
    }

    /**
     * Get Science Cut Off Point
     * @returns ScienceCutOffPoint
     */
    getScienceCutOffPoint() {
        return this.ScienceCutOffPoint;
    }

    /**
     * Set Science Cut Off Point
     * @param {number} ScienceCutOffPoint 
     */
    setScienceCutOffPoint(ScienceCutOffPoint) {
        this.ScienceCutOffPoint = ScienceCutOffPoint;
    }

    /**
     * Get Art Cut Off Point
     * @returns ArtCutOffPoint
     */
    getArtCutOffPoint() {
        return this.ArtCutOffPoint;
    }

    /**
     * Set Art Cut Off Point
     * @param {number} ArtCutOffPoint 
     */
    setArtCutOffPoint(ArtCutOffPoint) {
        this.ArtCutOffPoint = ArtCutOffPoint;
    }
}