const endpoint_URL = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";
const api_key = process.env.GOOGLE_PLACES_KEY;
const request_url = "https://places.googleapis.com/v1/places:searchNearby";


export async function fetchNearbyPlaces(dublin_Coordinates, radius) {
    const options = {
        method: "POST",
        headers:{
            "Content-Type": "application/json",
            "X-Goog-Api-Key": api_key,
            "X-Goog-FieldMask": "places.id,places.displayName.text,places.formattedAddress,places.rating,places.websiteUri,places.userRatingCount",
        },
        body: JSON.stringify({
            includedTypes: ["restaurant", "cafe", "bakery"],
            locationRestriction: {
                circle: {
                    center: {
                        latitude: dublin_Coordinates.lat,
                        longitude: dublin_Coordinates.lng
                    },
                    radius: radius
                },
            },
            maxResultCount: 20,
        })
    };

    try {
        const response = await fetch(request_url, options);
        if (!response.ok) {
            response.text().then(text => {
                console.error('Error response:', text);
                console.error('Error status:', response.status);
            });
            throw new Error('Network response was not ok');
        }
        const data_1 = await response.json();
        const formattedData = data_1.places.map(place => ({
            id: place.id,
            name: place.displayName.text,
            address: place.formattedAddress,
            rating: place.rating,
            website: place.websiteUri,
            numberOfUserRatings: place.userRatingCount
        }));
        console.log(formattedData);
        return formattedData;
    } catch (error) {
        console.error(error);
        throw error;
    }

}


