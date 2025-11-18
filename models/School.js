import Map from "./Map.js";
import TypeOfSchool from '../utils/TypeOfSchool.js';

/**
 * @class School
 * @memberof Map
 * @classdesc Generate a school with basic information
 * @author @Rin-chan
 */
export default class School extends Map {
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
        super(LocationID);
        this.SchoolID = SchoolID;
        this.Name = Name;
        this.YearCreated = YearCreated;
        this.TypeOfSchool = TypeOfSchool;
        this.SubjectOffered = new Array();
        this.CCAOffered = new Array();
        this.Affiliation = Affiliation;
    }

    /**
     * Find if value is equal to ID
     * @param {string} Value 
     * @param {string} ID 
     * @returns {boolean}
     */
    findIndex(Value, ID) {
        return Value == ID;
    }

    /**
     * Get SchoolID
     * @returns SchoolID
     */
    getSchoolID() {
        return this.SchoolID;
    }

    /**
     * Get Name
     * @returns Name
     */
    getName() {
        return this.Name;
    }

    /**
     * Set Name
     * @param {string} Name 
     */
    setName(Name) {
        this.Name = Name;
    }

    /**
     * Get Year Created
     * @returns YearCreated
     */
    getYearCreated() {
        return this.YearCreated;
    }

    /**
     * Set Year Created
     * @param {number} YearCreated 
     */
    setYearCreated(YearCreated) {
        this.YearCreated = YearCreated;
    }

    /**
     * Get Type of School
     * @returns {TypeOfSchool}
     */
    getTypeOfSchool() {
        return this.TypeOfSchool;
    }

    /**
     * Set Type of School
     * @param {TypeOfSchool} TypeOfSchool 
     */
    setTypeOfSchool(TypeOfSchool) {
        this.TypeOfSchool = TypeOfSchool;
    }

    /**
     * Add a subject
     * @param {string} Subject 
     */
    addSubject(Subject) {
        this.SubjectOffered.push(Subject);
    }

    /**
     * Get all subjects
     * @returns SubjectOffered
     */
    getAllSubjects() {
        return this.SubjectOffered;
    }

    /**
     * Remove specific subject by subject name
     * @param {string} Subject 
     */
    removeSubject(Subject) {
        const subjectIndex = this.SubjectOffered.indexOf(Subject);
        if (subjectIndex !== -1) {
            this.SubjectOffered.splice(subjectIndex, 1);
        }
    }

    /**
     * Remove all subjects
     */
    removeAllSubjects() {
        this.SubjectOffered = new Array();
    }

    /**
     * Add a CCA
     * @param {string} CCA 
     */
    addCCA(CCA) {
        this.CCAOffered.push(CCA);
    }

    /**
     * Get all CCAs
     * @returns CCAOffered
     */
    getAllCCAs() {
        return this.CCAOffered;
    }

    /**
     * Remove specific CCA by CCA name
     * @param {string} CCA 
     */
    removeCCA(CCA) {
        const ccaIndex = this.CCAOffered.indexOf(CCA);
        if (ccaIndex !== -1) {
            this.CCAOffered.splice(ccaIndex, 1);
        }
    }

    /**
     * Remove all CCAs
     */
    removeAllCCAs() {
        this.CCAOffered = new Array();
    }

    /**
     * Get Affiliation
     * @returns Affiliation
     */
    getAffiliation() {
        return this.Affiliation;
    }

    /**
     * Set Affiliation
     * @param {string} Affiliation 
     */
    setAffilaition(Affiliation) {
        this.Affiliation = Affiliation;
    }

    /**
     * Load Students
     * @deprecated
     */
    loadStudents() {

    }

    /**
     * Unload Students
     * @deprecated
     */
    unloadStudents() {

    }
}