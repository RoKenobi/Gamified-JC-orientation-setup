import Vehicle from "./Vehicle.js";
import Emote from './Emote.js';
import Player from './Player.js';

/**
 * @class Map
 * @classdesc Generate a Map to store data of objects
 * @author @Rin-chan and @NKay15
 */
export default class Map {
    /**
     * @constructor
     * @param {string} LocationID 
     * @param {Player} Player 
     */
    constructor(LocationID, Player) {
        this.LocationID = LocationID;
        this.BackgroundAsset = "";
        this.VehicleArray = new Array();
        this.Player = Player;
        this.EmoteArray = new Array();
    }

    /**
     * Find if value matches ID
     * @param {string} Value 
     * @param {string} ID 
     * @returns {boolean}
     */
    findIndex(Value, ID) {
        return Value == ID;
    }

    /**
     * Get LocationID
     * @returns LocationID
     */
    getLocationID() {
        return this.LocationID;
    }

    /**
     * Set background asset file location
     * @param {string} BackgroundAsset 
     */
    setBackgroundAsset(BackgroundAsset) {
        this.BackgroundAsset = BackgroundAsset;
    }

    /**
     * Get background asset file location
     * @returns BackgroundAsset
     */
    getBackgroundAsset() {
        return this.BackgroundAsset;
    }

    /**
     * Add a vehicle
     * @param {string} VehicleID 
     * @param {number} XAxis 
     * @param {number} YAxis 
     */
    addVehicle(VehicleID, XAxis, YAxis) {
        this.VehicleArray.push(new Vehicle(VehicleID, XAxis, YAxis));
    }

    /**
     * Get all vehicle
     * @returns VehicleArray
     */
    getVehicles() {
        return this.VehicleArray;
    }

    /**
     * Remove specific vehicle by ID
     * @param {string} VehicleID 
     */
    removeVehicle(VehicleID) {
        var vehicleIndex = -1;
        for(var x=0; x<this.VehicleArray.length; x++) {
            if(this.VehicleArray[x].getVehicleID() == VehicleID) {
                vehicleIndex = x;
                break;
            }
        }
        if (vehicleIndex !== -1) {
            this.VehicleArray.splice(vehicleIndex, 1);
        }
    }

    /**
     * Remove all vehicle
     */
    removeAllVehicle() {
        this.VehicleArray = new Array();
    }

    /**
     * Get Player
     * @returns Player
     */
    getPlayer() {
        return this.Player;
    }

    /**
     * Set Player
     * @param {Player} Player 
     */
    setPlayer(Player) {
        this.Player = Player;
    }

    /**
     * Add a emote
     * @param {string} EmoteID 
     * @param {string} PersonID 
     */
    addEmote(EmoteID, PersonID) {
        this.EmoteArray.push(new Emote(EmoteID, PersonID));
    }

    /**
     * Get all emote
     * @returns VehicleArray
     */
    getEmotes() {
        return this.VehicleArray;
    }

    /**
     * Remove specific emote by PersonID
     * @param {string} PersonID 
     */
    removeEmote(PersonID) {
        var emoteIndex = -1;
        for(var x=0; x<this.EmoteArray.length; x++) {
            if(this.EmoteArray[x].getPersonID() == PersonID) {
                emoteIndex = x;
                break;
            }
        }
        if (emoteIndex !== -1) {
            this.EmoteArray.splice(emoteIndex, 1);
        }
    }

    /**
     * Remove all emotes from map
     */
    removeAllEmotes() {
        this.EmoteArray = new Array();
    }

    /**
     * Load Background
     * @deprecated
     */
    loadBackground() {
        
    }

    /**
     * Load Vehicles
     * @deprecated
     */
    loadVehicles() {

    }

    /**
     * Load Persons
     * @deprecated
     */
    loadPersons() {

    }

    /**
     * Unload Background
     * @deprecated
     */
    unloadBackground() {

    }

    /**
     * Unload Vehicles
     * @deprecated
     */
    unloadVehicles() {

    }

    // Unload Persons
    /**
     * Unload Persons
     * @deprecated
     */
    unloadPersons() {
        
    }
}