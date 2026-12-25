
if (coordinates && coordinates.length === 2) {
mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
    container: 'map', // container ID
    center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 9 // starting zoom
});

const marker = new mapboxgl.Marker({color:"red"})
.setLngLat(coordinates) //Listing.geometry.coordinates 
.setPopup(new mapboxgl.Popup({offset : 25})
.setHTML("<h3><b>Welcome to WanderLust!</b></h3>")) 
.addTo(map);
}
