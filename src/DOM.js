import dark_wave_background from "./assets/image1.png";
import {Map} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

let main_content;
let globe;
let forecast;
let updated = false;
let weather_data;

export function createNewDom() {

    content.setAttribute("style","min-height: 100vh; min-width: 100vw; display: grid; grid-template: repeat(100,1fr) / repeat(100,1fr);")
    const header = document.createElement("div");
    header.setAttribute("style",`grid-area: 1/1/12/101; background-image: url(${dark_wave_background}); background-size: 100% auto;
        background-position: center; background-repeat: no-repeat;
        background-color: black; display: grid; grid-template: auto / repeat(50, 1fr);
    `);

    const namecard = document.createElement("div");
    namecard.setAttribute("id",'namecard');
    namecard.setAttribute("style",`grid-area: 1/20/1/40 ;color: white; padding: 10px; 
        display: flex; justify-content: center; align-items: center; color: white; 
        font-family: "Alex Brush", cursive; font-size: 2.5rem;
    `);
    namecard.innerHTML += "<p>Weather</p>";
    
    header.appendChild(namecard);
    content.appendChild(header);

    main_content = document.createElement("div");
    main_content.setAttribute("style", `grid-area: 12/1/101/101; display: grid; grid-template: 1fr / repeat(20, 1fr);`);
    main_content.setAttribute("id",'main_content');
    content.appendChild(main_content);

    let globe_area = document.createElement("div");
    globe_area.setAttribute('id','globe-area');
    globe_area.setAttribute('style','grid-area: 1/1/2/8; height: 100%; width: 100%; border: none;');
    main_content.appendChild(globe_area);

    forecast = document.createElement("div");
    forecast.setAttribute("style", 'grid-area: 1/8/2/21; background-color: white; padding: 20px;');
    forecast.setAttribute('class', 'forecast');
    main_content.appendChild(forecast);



    globe = new Map({
        container: 'globe-area',
        style: 'https://demotiles.maplibre.org/globe.json',
        center: [0,0],
        zoom: 1
    });
}



export function updateForecast(data) {
    forecast.replaceChildren();
    console.log(data);
    try{forecast.innerHTML += `<h1 font-size: 1000rem;>${data.address}</h1>`; }
    catch(error){
        forecast.innerHTML += `<h1 font-size: 1000rem;>${data.timezone}</h1>`;
    }

    forecast.innerHTML += 
    `
        <h2>${data.currentConditions.conditions}</h2>
        <h2>${data.currentConditions.temp} feels like ${data.currentConditions.feelslike}</h2>
        
    `;
}

export function onGlobeClick(callback) {
    globe.on('click', (e) => callback(e.lngLat));

}