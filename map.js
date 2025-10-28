let map;

function initMap() {
    let chihuahua = { lat: 28.649581, lng: -106.046729 }
    map = new google.maps.Map(document.getElementById("map"),{
        center: chihuahua,
        zoom: 14
    })

}