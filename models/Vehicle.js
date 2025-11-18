/**
 * @class Vehicle
 * @classdesc Generate a vehicle
 * @author @Rin-chan
 * @deprecated
 */
export default class Vehicle {
    /**
     * @constructor
     * @param {string} VehicleID 
     * @param {number} XAxis 
     * @param {number} YAxis 
     */
    constructor(VehicleID, XAxis, YAxis) {
        this.VehicleID = VehicleID;
        this.Asset = "";
        this.XAxis = XAxis;
        this.YAxis = YAxis;
    }

    /**
     * Get VehicleID
     * @returns VehicleID
     */
    getVehicleID() {
        return this.VehicleID;
    }

    /**
     * Set vehicle asset file location
     * @param {string} Asset 
     */
    setAsset(Asset) {
        this.Asset = Asset;
    }

    /**
     * Get vehicle asset file location
     * @returns Asset
     */
    getAsset() {
        return this.Asset;
    }

    /**
     * Set XAxis
     * @param {number} XAxis 
     */
    setXAxis(XAxis) {
        this.XAxis = XAxis;
    }

    /**
     * Get XAxis
     * @returns XAxis
     */
    getXAxis() {
        return this.XAxis;
    }

    /**
     * Set YAxis
     * @param {number} YAxis 
     */
    setYAxis(YAxis) {
        this.YAxis = YAxis;
    }

    /**
     * Get YAxis
     * @returns YAxis
     */
    getYAxis() {
        return this.YAxis;
    }
  }