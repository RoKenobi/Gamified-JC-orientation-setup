import { PublicApi } from "../api/public/public";
import { getAuthorizationToken } from "./oneMapAuth";
import { CoordinatesLowerCase } from "../interface/coordinates-lower-case";
import { RouteOptions } from "../interface/route-options";

export class RoutingService {
    private static authToken: string | null = null;
    static startCoordinates: CoordinatesLowerCase;
    static endCoordinates: CoordinatesLowerCase;
    static waypointsCoordinates: CoordinatesLowerCase[];
    public static async init(start: CoordinatesLowerCase, end: CoordinatesLowerCase, waypoints: CoordinatesLowerCase[]) {
        RoutingService.startCoordinates = start;
        RoutingService.endCoordinates = end;
        RoutingService.waypointsCoordinates = waypoints.slice(0, 3);
        RoutingService.authToken = await getAuthorizationToken();
    }
    public static async calculateRouteHandle(params: any) {
        try {
            const startLat = parseFloat(params['startLat'] ?? '');
            const startLng = parseFloat(params['startLng'] ?? '');
            const endLat = parseFloat(params['endLat'] ?? '');
            const endLng = parseFloat(params['endLng'] ?? '');
            const routeType = params['routeType'] as 'walk' | 'drive' | 'pt' | 'cycle';
            const options: RouteOptions = { routeType };
            const waypointsParam = params['waypoints'];
            const waypoints = waypointsParam ? JSON.parse(waypointsParam) : [];
            if (isNaN(startLat) || isNaN(startLng) || isNaN(endLat) || isNaN(endLng)) {
                throw new Error('Start and end coordinates are required');
            }
            if (!routeType || !['walk', 'drive', 'pt', 'cycle'].includes(routeType)) {
                throw new Error('Valid routeType is required (walk, drive, pt, or cycle');
            }
            if (routeType === 'pt') {
                const date = params[('date')];
                const time = params[('time')];
                const mode = params[('mode')] as 'TRANSIT' | 'BUS' | 'RAIL';
                const maxWalkDistance = params[('maxWalkDistance')];
                const numItineraries = params[('numItineraries')];
                if (!date || !time || !mode) {
                    throw new Error('Date, time, and mode are required for public transport routing');
                }
                options.date = date;
                options.time = time;
                options.mode = mode;
                if (maxWalkDistance) {
                    options.maxWalkDistance = parseInt(maxWalkDistance);
                }
                if (numItineraries) {
                    options.numItineraries = parseInt(numItineraries);
                }
            }
            console.log(`Routing request: ${routeType} from [${startLat},${startLng}] to [${endLat},${endLng}]`);
            if (waypoints.length > 0) {
                console.log(`With ${waypoints.length} waypoints`);
            }
            const initParams = {
                start: { latitude: startLat, longitude: startLng },
                end: { latitude: endLat, longitude: endLng },
                waypoints,
            };
            await RoutingService.init(initParams.start, initParams.end, initParams.waypoints);
            const response = await RoutingService.calculateRoute(options);
            return response;
        } catch (error: any) {
            console.error('Routing error:', error);
        }
    }
    public static async calculateRoute(options: RouteOptions): Promise<any> {
        try {
            const segments = [];
            let totalDistance = 0;
            let totalDuration = 0;
            if (RoutingService.waypointsCoordinates.length > 0) {
                const firstSegmentResult = await this.calculateSegment(
                    RoutingService.startCoordinates,
                    RoutingService.waypointsCoordinates[0],
                    options
                );
                segments.push({
                    start: RoutingService.startCoordinates,
                    end: RoutingService.waypointsCoordinates[0],
                    ...firstSegmentResult
                });
                totalDistance += firstSegmentResult.distance ?? 0;
                totalDuration += firstSegmentResult.duration ?? 0;
                for (let i = 0; i < RoutingService.waypointsCoordinates.length - 1; i++) {
                    const segmentResult = await this.calculateSegment(
                        RoutingService.waypointsCoordinates[i],
                        RoutingService.waypointsCoordinates[i + 1],
                        options
                    );
                    segments.push({
                        start: RoutingService.waypointsCoordinates[i],
                        end: RoutingService.waypointsCoordinates[i + 1],
                        ...segmentResult
                    });
                    totalDistance += segmentResult.distance ?? 0;
                    totalDuration += segmentResult.duration ?? 0;
                }
                const lastSegmentResult = await this.calculateSegment(
                    RoutingService.waypointsCoordinates[RoutingService.waypointsCoordinates.length - 1],
                    RoutingService.endCoordinates,
                    options
                );
                segments.push({
                    start: RoutingService.waypointsCoordinates[RoutingService.waypointsCoordinates.length - 1],
                    end: RoutingService.endCoordinates,
                    ...lastSegmentResult
                });
                totalDistance += lastSegmentResult.distance ?? 0;
                totalDuration += lastSegmentResult.duration ?? 0;
            }
            else {
                const directResult = await this.calculateSegment(
                    RoutingService.startCoordinates,
                    RoutingService.endCoordinates,
                    options
                );
                segments.push({
                    start: RoutingService.startCoordinates,
                    end: RoutingService.endCoordinates,
                    ...directResult
                });
                totalDistance += directResult.distance ?? 0;
                totalDuration += directResult.duration ?? 0;
            }
            return {
                segments,
                totalDistance,
                totalDuration,
                routeType: options.routeType
            };
        } catch (error: any) {
            console.error('Error calculating route:', error);
            throw error;
        }
    }
    static async calculateSegment(
        start: { latitude: number; longitude: number },
        end: { latitude: number; longitude: number },
        options: RouteOptions
    ): Promise<{ distance?: number; duration?: number; routeGeometry?: string; rawData?: any }> {
        const requestParam: any = {};
        const startParam = `${start.latitude},${start.longitude}`;
        const endParam = `${end.latitude},${end.longitude}`;
        requestParam['start'] = startParam;
        requestParam['end'] = endParam;
        requestParam['routeType'] = options.routeType;
        
        console.log(`RoutingService: Making API call for route type: ${options.routeType}`);
        
        if (options.routeType === 'pt') {
            if (!options.date || !options.time || !options.mode) {
                throw new Error('Date, time, and mode are required for public transport routing');
            }
            requestParam['date'] = options.date;
            requestParam['time'] = options.time;
            requestParam['mode'] = options.mode;
            if (options.maxWalkDistance) {
                requestParam['maxWalkDistance'] = options.maxWalkDistance;
            }
            if (options.numItineraries) {
                requestParam['numItineraries'] = options.numItineraries;
            }
        }
        try {
            let distance = 0;
            let duration = 0;
            let routeGeometry = '';
            let rawData = null;
            
            console.log('RoutingService: API request parameters:', JSON.stringify(requestParam));
            
            const { data } = await PublicApi.routingsvcRoute(requestParam);
            
            console.log(`RoutingService: API response received for ${options.routeType}:`, 
                options.routeType === 'pt' 
                    ? 'PT data' 
                    : `Summary: ${JSON.stringify(data.route_summary || {})}`);
            
            if (options.routeType === 'pt') {
                if (data.plan?.itineraries?.[0]) {
                    const itinerary = data.plan.itineraries[0];
                    duration = itinerary.duration || 0;
                    const legs = itinerary.legs;
                    if (legs?.length > 0) {
                        distance = legs.reduce((total: number, leg: any) => {
                            return total + (leg.distance || 0);
                        }, 0);
                        routeGeometry = legs.map((leg: any) => leg.legGeometry?.points || '').join('');
                        rawData = {
                            legs: legs,
                            duration: itinerary.duration,
                            walkDistance: itinerary.walkDistance,
                            startTime: itinerary.startTime,
                            endTime: itinerary.endTime
                        };
                    }
                }
            } else {
                if (data.route_summary?.total_distance) {
                    distance = data.route_summary.total_distance;
                }
                if (data.route_summary?.total_time) {
                    duration = data.route_summary.total_time;
                }
                if (data.route_geometry) {
                    routeGeometry = data.route_geometry;
                }
            }

            return {
                distance,
                duration,
                routeGeometry,
                rawData: options.routeType === 'pt' ? rawData : undefined
            };
        } catch (error) {
            console.error('Error calculating segment:', error);
            throw error;
        }
    }
}
