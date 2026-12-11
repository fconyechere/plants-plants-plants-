import {fetchNearbyPlaces} from '../services/places.js';
const dublin_Coordinates = { lat: 53.349805, lng: -6.26031 };
const radius = 1000; // in meters

fetchNearbyPlaces(dublin_Coordinates, radius)
    .then(places => {
        console.log('Nearby places:', places);
    })
    .catch(error => {
        console.error('Error fetching nearby places:', error);
    });

