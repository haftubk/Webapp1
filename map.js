// Initialize map container
const mapContainer = document.getElementById('map');
const mapOptions = {
    center: { lat: 40.7128, lng: -74.0060 },
    zoom: 12
};

// Create map instance
const map = new google.maps.Map(mapContainer, mapOptions);

// Add a marker
const marker = new google.maps.Marker({
    position: { lat: 40.7128, lng: -74.0060 },
    map: map,
    title: 'Map Marker'
});

// Add click listener
marker.addListener('click', () => {
    console.log('Marker clicked at:', marker.getPosition());
});