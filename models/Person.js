import playerFileJson from '../data/file/Player.json' with { type: 'json' };

import MapObj from "./MapObj.js";

/**
 * @class Person
 * @memberof MapObj
 * @classdesc Generate a Person which contains all the base information of character
 * @author @Rin-chan
 */
export default class Person extends MapObj {
    /**
     * @constructor
     * @param {string} PersonID 
     * @param {string} Name 
     * @param {string} gender 
     * @param {string} IdleAsset 
     */
    constructor(PersonID, Name, gender, IdleAsset) {
        super(PersonID);
        this.Name = Name;
        this.IdleAsset = IdleAsset;
        this.gender = gender;
    }
  
    /**
     * Set Name
     * @param {string} Name 
     */
    setName(Name) {
        this.Name = Name;
    }

    /**
     * Get Name
     * @returns Name
     */
    getName() {
      return this.Name;
    }

    /**
     * Set idle asset file location
     * @param {string} IdleAsset 
     */
    setIdle(IdleAsset) {
        this.IdleAsset = IdleAsset;
    }

    /**
     * Get idle assset file location
     * @returns IdleAsset
     */
    getIdle() {
        return this.IdleAsset;
    }

    /**
     * Set Gender
     * @param {string} gender 
     */
    setGender(gender) {
        this.Gender = Gender[gender];
    }

    /**
     * Get Gender
     * @returns Gender
     */
    getGender() {
        return this.Gender;
    }

    /**
     * Perform the Idle animation
     * @returns IdleAsset or null
     * @deprecated
     */
    doIdle() {
        // If there is no idle animation
        if (this.getIdle() == "" || this.getIdle() == null) {
            return;
        }
    }
  }