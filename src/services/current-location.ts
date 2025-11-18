import { Coordinates } from '../interface/common';
import { CoordinatesLowerCase } from '../interface/coordinates-lower-case';

export function getCurrentLocation(): Promise<CoordinatesLowerCase> {
    if (typeof window === 'undefined' || !window.navigator) {
        return Promise.reject(new Error('getCurrentLocation must be called from a browser environment'));
    }

    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            return reject(new Error("Geolocation is not supported in this browser."));
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
            },
            (error) => {
                let errorMessage = "Error retrieving current location";

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = "Location permission denied. Please allow location access.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = "Location information is unavailable.";
                        break;
                    case error.TIMEOUT:
                        errorMessage = "Location request timed out.";
                        break;
                }

                reject(new Error(errorMessage));
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });
}