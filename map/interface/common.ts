export type Coordinates = {
    LATITUDE: number;
    LONGITUDE: number;
};

// Extended Coordinates type with additional location information
export interface LocationResult extends Coordinates {
    SEARCHVAL: string;
    ADDRESS: string;
    BUILDING?: string;
    POSTAL?: string;
}

export interface AuthResponse {
    access_token: string;
    expiry_timestamp: string;
}