import { Coordinates } from '../interface/common';
import { LocationResult } from '../interface/common';
import { CoordinatesLowerCase } from '../interface/coordinates-lower-case';
export interface RouteLocation {
  type: 'current' | 'search';
  coordinates: CoordinatesLowerCase;
  details?: {
    searchValue?: string;
    address?: string;
    building?: string;
    postalCode?: string;
  };
}

export class RouteService {
  private static instance: RouteService;
  private startLocation: RouteLocation | null = null;
  private endLocation: RouteLocation | null = null;
  private waypoints: RouteLocation[] = [];

  public static getInstance(): RouteService {
    if (!RouteService.instance) {
      RouteService.instance = new RouteService();
    }
    return RouteService.instance;
  }

  public setStartLocation(location: RouteLocation): void {
    this.startLocation = location;
    console.log('Start location set:', location);
  }

  public setEndLocation(location: RouteLocation): void {
    this.endLocation = location;
    console.log('End location set:', location);
  }

  public addWaypoint(location: RouteLocation): void {
    this.waypoints.push(location);
    console.log('Waypoint added:', location);
  }

  public removeWaypoint(index: number): boolean {
    if (index >= 0 && index < this.waypoints.length) {
      this.waypoints.splice(index, 1);
      console.log('Waypoint removed at index:', index);
      return true;
    }
    return false;
  }

  public clearWaypoints(): void {
    this.waypoints = [];
    console.log('All waypoints cleared');
  }

  public getStartLocation(): RouteLocation | null {
    return this.startLocation;
  }

  public getEndLocation(): RouteLocation | null {
    return this.endLocation;
  }

  public getWaypoints(): RouteLocation[] {
    return [...this.waypoints];
  }

  public clearRoute(): void {
    this.startLocation = null;
    this.endLocation = null;
    this.waypoints = [];
    console.log('Route cleared');
  }

  public static fromCurrentLocation(coordinates: CoordinatesLowerCase): RouteLocation {
    return {
      type: 'current',
      coordinates
    };
  }

  public static fromSearchResult(result: LocationResult): RouteLocation {
    return {
      type: 'search',
      coordinates: {
        latitude: result.LATITUDE,
        longitude: result.LONGITUDE
      },
      details: {
        searchValue: result.SEARCHVAL,
        address: result.ADDRESS,
        building: result.BUILDING,
        postalCode: result.POSTAL
      }
    };
  }
}
