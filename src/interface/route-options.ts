export interface RouteOptions {
    routeType: 'walk' | 'drive' | 'pt' | 'cycle';
    date?: string;
    time?: string;
    mode?: 'TRANSIT' | 'BUS' | 'RAIL';
    maxWalkDistance?: number;
    numItineraries?: number;
}