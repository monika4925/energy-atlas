// ENERGY DATA FOR STATES

var energyData = {

"Tamil Nadu":["Wind Energy","Solar Energy","Nuclear Energy","Thermal Energy"],

"Karnataka":["Solar Energy","Hydro Energy","Wind Energy"],

"Kerala":["Hydro Energy","Solar Energy"],

"Telangana":["Thermal Energy","Solar Energy"],

"Andhra Pradesh":["Solar Energy","Wind Energy","Thermal Energy"],

"Maharashtra":["Thermal Energy","Hydro Energy","Solar Energy"],

"Gujarat":["Solar Energy","Wind Energy","Thermal Energy"],

"Rajasthan":["Solar Energy","Wind Energy"],

"Punjab":["Solar Energy","Thermal Energy"],

"Haryana":["Solar Energy","Thermal Energy"],

"Uttar Pradesh":["Thermal Energy","Hydro Energy","Solar Energy"],

"Bihar":["Thermal Energy","Solar Energy"],

"Madhya Pradesh":["Solar Energy","Wind Energy","Hydro Energy"],

"Chhattisgarh":["Thermal Energy","Solar Energy"],

"Jharkhand":["Thermal Energy","Solar Energy"],

"West Bengal":["Thermal Energy","Hydro Energy"],

"Odisha":["Thermal Energy","Hydro Energy","Solar Energy"],

"Assam":["Hydro Energy","Solar Energy"],

"Himachal Pradesh":["Hydro Energy","Solar Energy"],

"Uttarakhand":["Hydro Energy","Solar Energy"],

"Jammu and Kashmir":["Hydro Energy","Solar Energy"]

};

// CREATE MAP

var map = L.map('map').setView([22.5937,78.9629],5);

// BETTER MAP STYLE

L.tileLayer(
'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
{
attribution:'© OpenStreetMap © CARTO',
subdomains:'abcd',
maxZoom:19
}).addTo(map);

var geojson;

// HOVER EFFECT

function highlightFeature(e){

var layer = e.target;

layer.setStyle({
weight:3,
color:'#000',
fillOpacity:0.8
});

}

function resetHighlight(e){

geojson.resetStyle(e.target);

}

// LOAD INDIA STATES

fetch("india-states.geojson")
.then(res=>res.json())
.then(data=>{

geojson = L.geoJSON(data,{

style:{

color:"#1f2937",
weight:2,
fillColor:"#60a5fa",
fillOpacity:0.6

},

onEachFeature:function(feature,layer){

layer.on({

mouseover:highlightFeature,

mouseout:resetHighlight,

click:function(){

map.fitBounds(layer.getBounds());

let state = feature.properties.NAME_1;

let energies = energyData[state] || ["Energy data coming soon"];

layer.bindPopup(
"<h3>"+state+"</h3>"+
"<b>Energy Sources:</b><br>"+
energies.join("<br>")
).openPopup();

}

});

}

}).addTo(map);

});

// DARK MODE

document
.getElementById("toggleTheme")
.onclick=function(){

document.body.classList.toggle("dark");

};

// ENERGY CHART

var ctx = document.getElementById("energyChart");

new Chart(ctx,{

type:"pie",

data:{

labels:["Solar","Wind","Hydro","Thermal"],

datasets:[{

data:[30,25,20,25]

}]

}

});

