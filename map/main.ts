import { elasticSearch } from './api/common/common';
import { RouteService } from './services/route-service';
import { getCurrentLocation } from './services/current-location';
import { RoutingService } from './services/routing-service';
// Get the route service instance
const routeService = RouteService.getInstance();

// Expose elasticSearch to the window object
declare global {
    interface Window {
        main: {
            elasticSearch: typeof elasticSearch;
            getCurrentLocation: typeof getCurrentLocation;
            getLocationName: typeof getLocationName;
            useCurrentLocation: (inputType: string) => Promise<void>;
            searchLocations: (query: string) => Promise<any>;
            routeService: typeof routeService;
            RoutingService: typeof RoutingService;
        };
    }
}

// Initialize the main object on window
window.main = {
    elasticSearch: elasticSearch,
    getCurrentLocation: getCurrentLocation,
    getLocationName: getLocationName,
    useCurrentLocation: useCurrentLocationHandler,
    searchLocations: searchLocationsHandler,
    routeService: routeService,
    RoutingService: RoutingService
};

// Current coordinates from browser geolocation
let currentCoordinates: any = null;

// Function to get current location from browser and set it for a specific input type
async function useCurrentLocationHandler(inputType: string): Promise<void> {
    try {
        const coords = await getCurrentLocation();
        currentCoordinates = coords;
        
        const location = RouteService.fromCurrentLocation(coords);
        
        // Set the location based on input type
        if (inputType === 'start') {
            routeService.setStartLocation(location);
        } else if (inputType === 'end') {
            routeService.setEndLocation(location);
        } else if (inputType === 'waypoint') {
            routeService.addWaypoint(location);
        }
        
        return Promise.resolve();
    } catch (error) {
        console.error("Error getting current location:", error);
        return Promise.reject(error);
    }
}

// Function to search locations and return results
async function searchLocationsHandler(query: string): Promise<any> {
    if (!query || query.trim() === '') {
        return Promise.resolve([]);
    }
    
    try {
        const params = {
            searchVal: query,
            returnGeom: 'Y',
            getAddrDetails: 'Y',
            pageNum: 1,
            pageSize: 10
        };
        
        const response: any = await elasticSearch(params);
        
        if (response && response.data && response.data.results) {
            return Promise.resolve(response.data.results);
        }
        
        return Promise.resolve([]);
    } catch (error) {
        console.error("Search error:", error);
        return Promise.reject(error);
    }
}

// Function to get current location from browser
// Using the imported getCurrentLocation function instead of defining it inline
// ... existing code ...

// Helper function to format distance
function formatDistance(meters: any) {
    if (meters < 1000) {
        return `${meters.toFixed(0)} m`;
    } else {
        return `${(meters / 1000).toFixed(2)} km`;
    }
}

// Helper function to format duration
function formatDuration(seconds: any) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    let result = '';
    if (hours > 0) {
        result += `${hours} hr `;
    }
    if (minutes > 0 || hours > 0) {
        result += `${minutes} min `;
    }
    if (remainingSeconds > 0 || (hours === 0 && minutes === 0)) {
        result += `${remainingSeconds.toFixed(0)} sec`;
    }

    return result.trim();
}

// Helper function to get route type label
function getRouteTypeLabel(routeType: any) {
    switch (routeType) {
        case 'walk': return 'Walking';
        case 'drive': return 'Driving';
        case 'cycle': return 'Cycling';
        case 'pt': return 'Public Transport';
        default: return routeType;
    }
}

// Function to get location name
function getLocationName(location: any) {
    if (!location) return 'Unknown';

    if (location.type === 'current') {
        return 'Current Location';
    } else if (location.type === 'search') {
        let name = location.details.searchValue;
        if (location.details.building) {
            name += ` (${location.details.building})`;
        }
        return name;
    }

    // Fallback to coordinates
    return `${location.coordinates.latitude.toFixed(6)}, ${location.coordinates.longitude.toFixed(6)}`;
}

// Function to calculate route
async function calculateRoute() {
    const startLocation: any = routeService.getStartLocation();
    const endLocation: any = routeService.getEndLocation();
    const waypoints: any = routeService.getWaypoints();

    if (!startLocation || !endLocation) {
        alert('Please select both start and end locations');
        return;
    }

    // Check if start and end locations are the same
    if (startLocation.coordinates.latitude === endLocation.coordinates.latitude &&
        startLocation.coordinates.longitude === endLocation.coordinates.longitude) {
        alert('Start and end locations cannot be the same. Please select different locations.');
        return;
    }

    const routeType = (document.getElementById('routeType') as any)?.value;
    const routeResult: any = document.getElementById('routeResult');
    const routeSummary: any = document.getElementById('routeSummary');
    const routeSegments: any = document.getElementById('routeSegments');

    // Show loading state
    routeResult.style.display = 'block';
    routeSummary.innerHTML = '<div class="loading">Calculating route...</div>';
    routeSegments.innerHTML = '';

    try {
        // Build request parameters
        const params: any = {};
        params['startLat'] = startLocation.coordinates.latitude;
        params['startLng'] = startLocation.coordinates.longitude;
        params['endLat'] = endLocation.coordinates.latitude;
        params['endLng'] = endLocation.coordinates.longitude;
        params['routeType'] = routeType;

        // Add waypoints if any
        if (waypoints.length > 0) {
            const waypointsData = waypoints.map((wp: any) => ({
                latitude: wp.coordinates.latitude,
                longitude: wp.coordinates.longitude
            }));
            params['waypoints'] = JSON.stringify(waypointsData);
        }

        // Add public transport options if needed
        if (routeType === 'pt') {
            const date = (document.getElementById('ptDate') as any).value;
            const time = (document.getElementById('ptTime') as any).value;
            const mode = (document.getElementById('ptMode') as any).value.toUpperCase();
            const maxWalkDistance = (document.getElementById('ptMaxWalkDistance') as any).value;
            const numItineraries = (document.getElementById('ptNumItineraries') as any).value;

            if (!date || !time) {
                throw new Error('Date and time are required for public transport routing');
            }

            params['date'] = date;
            params['time'] = time;
            params['mode'] = mode;

            if (maxWalkDistance) {
                params['maxWalkDistance'] = maxWalkDistance;
            }

            if (numItineraries) {
                params['numItineraries'] = numItineraries;

            }
        }

        // Make API request
        const routeResult = await RoutingService.calculateRouteHandle(params);
        
        if (routeResult.error) {
            routeSummary.innerHTML = `<div class="error">Error: ${routeResult.message}</div>`;
            console.error('Route calculation error:', routeResult.details);
            return;
        }

        // Display route summary
        const startName = getLocationName(startLocation);
        const endName = getLocationName(endLocation);
        let summaryHTML = `
                <strong>${getRouteTypeLabel(routeType)} Route:</strong> 
                ${startName} to ${endName}
            `;

        if (waypoints.length > 0) {
            const waypointNames = waypoints.map((wp: any) => getLocationName(wp)).join(', ');
            summaryHTML += ` via ${waypointNames}`;
        }

        summaryHTML += `<br>
                <div>Total Distance: ${formatDistance(routeResult.totalDistance)}</div>
                <div>Total Duration: ${formatDuration(routeResult.totalDuration)}</div>
            `;

        routeSummary.innerHTML = summaryHTML;

        // Display route segments
        routeSegments.innerHTML = '';

        if (routeResult.segments && routeResult.segments.length > 0) {
            routeResult.segments.forEach((segment: any, index: any) => {
                const fromName = index === 0 ? getLocationName(startLocation) :
                    getLocationName(waypoints[index - 1]);

                const toName = index === routeResult.segments.length - 1 ? getLocationName(endLocation) :
                    getLocationName(waypoints[index]);

                const segmentElement = document.createElement('div');
                segmentElement.className = 'route-segment';

                // Basic segment info
                let segmentHTML = `
                        <div><strong>Segment ${index + 1}:</strong> ${fromName} to ${toName}</div>
                        <div>Distance: ${formatDistance(segment.distance || 0)}</div>
                        <div>Duration: ${formatDuration(segment.duration || 0)}</div>
                    `;

                // Add detailed public transport information if available
                if (routeType === 'pt' && segment.rawData) {
                    // For public transport segments with multiple legs
                    if (segment.rawData.legs && Array.isArray(segment.rawData.legs)) {
                        segmentHTML += `<div class="pt-details">`;
                        segmentHTML += `<div><strong>Journey Details:</strong></div>`;

                        // Display each leg of the journey
                        segment.rawData.legs.forEach((leg: any, legIndex: any) => {
                            // Add transport mode badge
                            segmentHTML += `<div class="leg-details">`;
                            // Map SUBWAY mode to RAIL for display
                            const displayMode = leg.mode === 'SUBWAY' ? 'RAIL' : leg.mode;
                            segmentHTML += `<div><span class="transport-mode mode-${displayMode}">${displayMode}</span>`;

                            // Add route information
                            if (leg.mode === 'BUS' || leg.mode === 'RAIL' || leg.mode === 'TRANSIT' || leg.mode === 'SUBWAY') {
                                const routeName = leg.routeLongName ||
                                    (leg.agencyName ? `${leg.agencyName} ${displayMode} ${leg.route}` :
                                        `${displayMode} ${leg.route}`);

                                // For rail/subway, display the rail code
                                if ((leg.mode === 'RAIL' || leg.mode === 'SUBWAY') && leg.from && leg.from.stopCode && leg.to && leg.to.stopCode) {
                                    segmentHTML += `<strong>${routeName} (${leg.from.stopCode} to ${leg.to.stopCode})</strong>`;
                                } else {
                                    segmentHTML += `<strong>${routeName}</strong>`;
                                }
                            } else if (leg.mode === 'WALK') {
                                segmentHTML += `<strong>Walking</strong>`;
                            }
                            segmentHTML += `</div>`;

                            // Add departure and arrival times
                            if (leg.startTime && leg.endTime) {
                                const departureTime = new Date(leg.startTime);
                                const arrivalTime = new Date(leg.endTime);

                                segmentHTML += `<div><strong>From:</strong> ${leg.from?.name || 'Unknown'} at ${departureTime.toLocaleTimeString()}</div>`;
                                segmentHTML += `<div><strong>To:</strong> ${leg.to?.name || 'Unknown'} at ${arrivalTime.toLocaleTimeString()}</div>`;
                            }

                            // Add distance and duration for this specific leg
                            if (leg.distance || leg.duration) {
                                if (leg.distance) {
                                    segmentHTML += `<div><strong>Distance:</strong> ${formatDistance(leg.distance)}</div>`;
                                }
                                if (leg.duration) {
                                    segmentHTML += `<div><strong>Duration:</strong> ${formatDuration(leg.duration)}</div>`;
                                }
                            }

                            // Add intermediate stops if available
                            if (leg.intermediateStops && leg.intermediateStops.length > 0) {
                                segmentHTML += `<div><strong>Intermediate Stops:</strong></div><ol class="stops-list">`;

                                leg.intermediateStops.forEach((stop: any) => {
                                    const stopTime = new Date(stop.arrival);
                                    segmentHTML += `<li>${stop.name}${stop.stopCode ? ` (${stop.stopCode})` : ''} (${stopTime.toLocaleTimeString()})</li>`;
                                });

                                segmentHTML += `</ol>`;
                            }

                            segmentHTML += `</div>`;
                        });

                        segmentHTML += `</div>`;
                    }
                    // For backward compatibility with old format
                    else if (segment.rawData.mode === 'BUS' || segment.rawData.mode === 'RAIL' || segment.rawData.mode === 'TRANSIT' || segment.rawData.mode === 'SUBWAY') {
                        segmentHTML += '<div class="pt-details">';

                        // Add transport mode and route info
                        if (segment.rawData.mode && segment.rawData.route) {
                            // Map SUBWAY mode to RAIL for display
                            const displayMode = segment.rawData.mode === 'SUBWAY' ? 'RAIL' : segment.rawData.mode;
                            const routeName = segment.rawData.routeLongName ||
                                (segment.rawData.agencyName ? `${segment.rawData.agencyName} ${displayMode} ${segment.rawData.route}` :
                                    `${displayMode} ${segment.rawData.route}`);

                            segmentHTML += '<div>';
                            segmentHTML += `<span class="transport-mode mode-${displayMode}">${displayMode}</span>`;
                            segmentHTML += `<strong>${routeName}</strong>`;
                            segmentHTML += '</div>';
                        }

                        // Add departure and arrival times
                        if (segment.rawData.startTime && segment.rawData.endTime) {
                            const departureTime = new Date(segment.rawData.startTime);
                            const arrivalTime = new Date(segment.rawData.endTime);

                            segmentHTML += `<div><strong>Departure:</strong> ${departureTime.toLocaleTimeString()} from ${segment.rawData.from?.name || 'Unknown'}</div>`;
                            segmentHTML += `<div><strong>Arrival:</strong> ${arrivalTime.toLocaleTimeString()} at ${segment.rawData.to?.name || 'Unknown'}</div>`;
                        }

                        // Add distance and duration for this specific leg
                        if (segment.rawData.distance || segment.rawData.duration) {
                            segmentHTML += '<div class="leg-details">';
                            if (segment.rawData.distance) {
                                segmentHTML += `<div><strong>Distance:</strong> ${formatDistance(segment.rawData.distance)}</div>`;
                            }
                            if (segment.rawData.duration) {
                                segmentHTML += `<div><strong>Duration:</strong> ${formatDuration(segment.rawData.duration)}</div>`;
                            }
                            segmentHTML += '</div>';
                        }

                        // Add intermediate stops if available
                        if (segment.rawData.intermediateStops && segment.rawData.intermediateStops.length > 0) {
                            segmentHTML += `<div><strong>Intermediate Stops:</strong></div><ol class="stops-list">`;

                            segment.rawData.intermediateStops.forEach((stop: any) => {
                                const stopTime = new Date(stop.arrival);
                                segmentHTML += `<li>${stop.name} (${stopTime.toLocaleTimeString()})</li>`;
                            });

                            segmentHTML += `</ol>`;
                        }

                        segmentHTML += `</div>`;
                    } else if (segment.rawData.mode === 'WALK') {
                        // For walking segments in public transport
                        segmentHTML += '<div class="pt-details">';
                        segmentHTML += '<div><span class="transport-mode mode-WALK">WALK</span> segment</div>';

                        if (segment.rawData.from && segment.rawData.to) {
                            segmentHTML += `<div>From ${segment.rawData.from.name} to ${segment.rawData.to.name}</div>`;
                        }

                        // Add distance and duration for walking segment
                        if (segment.rawData.distance || segment.rawData.duration) {
                            segmentHTML += '<div class="leg-details">';
                            if (segment.rawData.distance) {
                                segmentHTML += `<div><strong>Distance:</strong> ${formatDistance(segment.rawData.distance)}</div>`;
                            }
                            if (segment.rawData.duration) {
                                segmentHTML += `<div><strong>Duration:</strong> ${formatDuration(segment.rawData.duration)}</div>`;
                            }
                            segmentHTML += '</div>';
                        }

                        segmentHTML += '</div>';
                    } else if (routeType === 'pt') {
                        // If we're in PT mode but don't have rawData, add a note
                        segmentHTML += '<div class="pt-details">';
                        segmentHTML += '<div>Detailed information not available for this segment.</div>';
                        segmentHTML += '</div>';
                    }
                }

                segmentElement.innerHTML = segmentHTML;
                routeSegments.appendChild(segmentElement);
            });
        }
    } catch (error: any) {
        routeSummary.innerHTML = `<div class="error">Error: ${error.message}</div>`;
        console.error("Route calculation error:", error);
    }
}

// Function to update the selected locations display
function updateSelectedLocationsDisplay() {
    const startLocation = routeService.getStartLocation();
    const endLocation = routeService.getEndLocation();
    const waypoints = routeService.getWaypoints();

    const selectedLocationsSection: any = document.getElementById('selectedLocationsSection');
    const startLocationElement: any = document.getElementById('startLocation');
    const startLocationDetails: any = document.getElementById('startLocationDetails');
    const endLocationElement: any = document.getElementById('endLocation');
    const endLocationDetails: any = document.getElementById('endLocationDetails');
    const waypointsContainer: any = document.getElementById('waypointsContainer');
    const waypointsList: any = document.getElementById('waypointsList');
    const calculateRouteBtn: any = document.getElementById('calculateRouteBtn');

    // Show the section if we have any locations
    if (startLocation || endLocation || waypoints.length > 0) {
        selectedLocationsSection.style.display = 'block';
    } else {
        selectedLocationsSection.style.display = 'none';
        return;
    }

    // Update start location
    if (startLocation) {
        startLocationElement.style.display = 'block';
        startLocationDetails.innerHTML = formatLocationDetails(startLocation);
    } else {
        startLocationElement.style.display = 'none';
    }

    // Update end location
    if (endLocation) {
        endLocationElement.style.display = 'block';
        endLocationDetails.innerHTML = formatLocationDetails(endLocation);
    } else {
        endLocationElement.style.display = 'none';
    }

    // Update waypoints
    if (waypoints.length > 0) {
        waypointsContainer.style.display = 'block';
        waypointsList.innerHTML = '';

        waypoints.forEach((waypoint: any, index: any) => {
            const waypointItem = document.createElement('div');
            waypointItem.className = 'waypoint-item';
            waypointItem.innerHTML = `
                    <div class="waypoint-details">
                        <span class="waypoint-number">Waypoint ${index + 1}:</span>
                        ${formatLocationDetails(waypoint)}
                    </div>
                    <div class="waypoint-actions">
                        ${index > 0 ? `<button class="select-btn move-waypoint move-up" data-index="${index}">↑</button>` : ''}
                        ${index < waypoints.length - 1 ? `<button class="select-btn move-waypoint move-down" data-index="${index}">↓</button>` : ''}
                        <button class="select-btn remove-waypoint" data-index="${index}">Remove</button>
                    </div>
                `;
            waypointsList.appendChild(waypointItem);
        });

        // Add event listeners for remove buttons
        const removeButtons = waypointsList.querySelectorAll('.remove-waypoint');
        removeButtons.forEach((button: any) => {
            button.addEventListener('click', (e: any) => {
                const index = parseInt(e.target.dataset.index);
                routeService.removeWaypoint(index);
                updateSelectedLocationsDisplay();
            });
        });

        // Add event listeners for move up buttons
        const moveUpButtons = waypointsList.querySelectorAll('.move-up');
        moveUpButtons.forEach((button: any) => {
            button.addEventListener('click', (e: any) => {
                const index = parseInt(e.target.dataset.index);
                if (index > 0) {
                    swapWaypoints(index, index - 1);
                    updateSelectedLocationsDisplay();
                }
            });
        });

        // Add event listeners for move down buttons
        const moveDownButtons = waypointsList.querySelectorAll('.move-down');
        moveDownButtons.forEach((button: any) => {
            button.addEventListener('click', (e: any) => {
                const index = parseInt(e.target.dataset.index);
                if (index < waypoints.length - 1) {
                    swapWaypoints(index, index + 1);
                    updateSelectedLocationsDisplay();
                }
            });
        });
    } else {
        waypointsContainer.style.display = 'none';
    }

    // Enable calculate route button if both start and end are set
    calculateRouteBtn.disabled = !startLocation || !endLocation;

    // Hide route result when locations change
    (document.getElementById('routeResult') as any).style.display = 'none';
}

// Function to swap two waypoints
function swapWaypoints(index1: any, index2: any) {
    const waypoints = routeService.getWaypoints();
    if (index1 >= 0 && index1 < waypoints.length && index2 >= 0 && index2 < waypoints.length) {
        const temp = waypoints[index1];
        waypoints[index1] = waypoints[index2];
        waypoints[index2] = temp;

        // Update the waypoints in the route service
        routeService.clearWaypoints();
        waypoints.forEach((waypoint: any) => {
            routeService.addWaypoint(waypoint);
        });
    }
}

// Format location details for display
function formatLocationDetails(location: any) {
    const typeLabel = `<span class="location-type type-${location.type}">${location.type === 'current' ? 'Current' : 'Search'}</span>`;

    if (location.type === 'current') {
        return `${typeLabel} Current Location`;
    } else {
        return `${typeLabel} ${location.details.searchValue}${location.details.building ? ` (${location.details.building})` : ''}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Get Current Location (Browser)
    const getCurrentLocationBtn: any = document.getElementById('getCurrentLocationBtn');
    const currentLocationResult: any = document.getElementById('currentLocationResult');

    getCurrentLocationBtn.addEventListener('click', async () => {
        currentLocationResult.textContent = 'Getting your location...';
        currentLocationResult.className = 'result loading';

        try {
            const coords = await getCurrentLocation();
            currentCoordinates = coords; // Store the coordinates

            currentLocationResult.innerHTML = `
                    <strong>Success!</strong><br>
                    <div>Your current location has been detected.</div>
                    <div class="location-actions">
                        <button id="useAsStartBtn" class="select-btn">Use as Start</button>
                        <button id="useAsEndBtn" class="select-btn">Use as End</button>
                        <button id="addAsWaypointBtn" class="select-btn add-as-waypoint">Add as Waypoint</button>
                    </div>
                `;
            currentLocationResult.className = 'result';

            // Add event listeners for the buttons
            (document.getElementById('useAsStartBtn') as any).addEventListener('click', () => {
                const location = RouteService.fromCurrentLocation(currentCoordinates);
                routeService.setStartLocation(location);
                updateSelectedLocationsDisplay();
            });

            (document.getElementById('useAsEndBtn') as any).addEventListener('click', () => {
                const location = RouteService.fromCurrentLocation(currentCoordinates);
                routeService.setEndLocation(location);
                updateSelectedLocationsDisplay();
            });

            (document.getElementById('addAsWaypointBtn') as any).addEventListener('click', () => {
                const location = RouteService.fromCurrentLocation(currentCoordinates);
                routeService.addWaypoint(location);
                updateSelectedLocationsDisplay();
            });
        } catch (error: any) {
            currentLocationResult.textContent = `Error: ${error.message}`;
            currentLocationResult.className = 'result error';
            console.error("Location error:", error);
        }
    });

    // Search Location by Address (Server)
    const searchLocationBtn: any = document.getElementById('searchLocationBtn');
    const addressInput: any = document.getElementById('addressInput');
    const searchLocationResult: any = document.getElementById('searchLocationResult');

    (searchLocationBtn as any).addEventListener('click', async () => {
        const address = addressInput.value.trim();

        if (!address) {
            searchLocationResult.textContent = 'Please enter an address or postal code';
            searchLocationResult.className = 'result error';
            return;
        }

        searchLocationResult.textContent = 'Searching...';
        searchLocationResult.className = 'result loading';

        try {
            const params = {
                searchVal: address,
                returnGeom: 'Y',
                getAddrDetails: 'Y',
                pageNum: 1,
                pageSize: 10
            };
            let result = null;

            try {
                const response: any = await elasticSearch(params);
                result = response.data;
            } catch (error: any) {
                throw new Error(`HTTP error! status: ${error}`);
            }
            // if (!response.ok) {
            //     throw new Error(`HTTP error! status: ${response.status}`);
            // }

            // const data = await result.json();
            const data = result;

            if (!data.results || data.results.length === 0) {
                searchLocationResult.textContent = 'No results found for your search.';
                return;
            }

            // Display the top 10 results
            let resultsHTML = `<strong>Top ${data.results.length} Results for "${address}":</strong><br><br>`;
            data.results.forEach((location: any, index: any) => {
                resultsHTML += `
                        <div class="location-item" data-index="${index}">
                            <div class="location-address">${index + 1}. ${location.SEARCHVAL}</div>
                            <div class="location-details">
                                Address: ${location.ADDRESS || 'N/A'}<br>
                                ${location.BUILDING ? `Building: ${location.BUILDING}<br>` : ''}
                                ${location.POSTAL ? `Postal Code: ${location.POSTAL}` : ''}
                            </div>
                            <div class="location-actions">
                                <button class="select-btn use-as-start">Use as Start</button>
                                <button class="select-btn use-as-end">Use as End</button>
                                <button class="select-btn add-as-waypoint">Add as Waypoint</button>
                            </div>
                        </div>
                    `;
            });

            searchLocationResult.innerHTML = resultsHTML;
            searchLocationResult.className = 'result';

            // Store the search results for later use
            searchLocationResult.searchResults = data.results;

            // Add event listeners for the buttons
            const locationItems = searchLocationResult.querySelectorAll('.location-item');
            locationItems.forEach((item: any) => {
                const index = parseInt(item.dataset.index);
                const location = data.results[index];

                item.querySelector('.use-as-start').addEventListener('click', () => {
                    const routeLocation = RouteService.fromSearchResult(location);
                    routeService.setStartLocation(routeLocation);
                    updateSelectedLocationsDisplay();
                });

                item.querySelector('.use-as-end').addEventListener('click', () => {
                    const routeLocation = RouteService.fromSearchResult(location);
                    routeService.setEndLocation(routeLocation);
                    updateSelectedLocationsDisplay();
                });

                item.querySelector('.add-as-waypoint').addEventListener('click', () => {
                    const routeLocation = RouteService.fromSearchResult(location);
                    routeService.addWaypoint(routeLocation);
                    updateSelectedLocationsDisplay();
                });
            });
        } catch (error: any) {
            searchLocationResult.textContent = `Error: ${error.message}`;
            searchLocationResult.className = 'result error';
            console.error("Search error:", error);
        }
    });

    // Route type change handler
    const routeTypeSelect: any = document.getElementById('routeType');
    const ptOptions: any = document.getElementById('ptOptions');

    routeTypeSelect.addEventListener('change', () => {
        if (routeTypeSelect.value === 'pt') {
            ptOptions.style.display = 'block';

            // Set default date and time if empty
            const dateInput: any = document.getElementById('ptDate');
            const timeInput: any = document.getElementById('ptTime');

            if (!dateInput.value) {
                const now = new Date();
                const month = String(now.getMonth() + 1).padStart(2, '0');
                const day = String(now.getDate()).padStart(2, '0');
                const year = now.getFullYear();
                dateInput.value = `${month}-${day}-${year}`;
            }

            if (!timeInput.value) {
                const now = new Date();
                const hours = String(now.getHours()).padStart(2, '0');
                const minutes = String(now.getMinutes()).padStart(2, '0');
                const seconds = String(now.getSeconds()).padStart(2, '0');
                timeInput.value = `${hours}${minutes}${seconds}`;
            }
        } else {
            ptOptions.style.display = 'none';
        }
    });

    // Calculate route button
    const calculateRouteBtn: any = document.getElementById('calculateRouteBtn');
    calculateRouteBtn.addEventListener('click', calculateRoute);


    // Clear route button
    const clearRouteBtn: any = document.getElementById('clearRouteBtn');
    clearRouteBtn.addEventListener('click', () => {
        routeService.clearRoute();
        updateSelectedLocationsDisplay();
        (document.getElementById('routeResult') as any).style.display = 'none';
    });
});