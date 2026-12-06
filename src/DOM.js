import dark_wave_background from "./assets/image1.png";
import globe_background from "./assets/globe-background.jpg";
import {Map} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import defer * as clear from "./assets/clear.png";
import defer * as cloudy from "./assets/cloudy.png";
import defer * as overcast from "./assets/overcast.png";
import defer * as rain from "./assets/rain.png";
import defer * as snow from "./assets/snow.png";
import defer * as wind from "./assets/wind.png";
import defer * as cloudy_night from "./assets/cloudy-night.png";
import defer * as clear_night from "./assets/clear-night.png";
import { getWeatherData } from "./index.js";

import Chart from "chart.js/auto";

let main_content;
let globe;
let forecast;
let scale = 1; // 0: f, 1: c;

export function createNewDom() {

    content.setAttribute("style","min-height: 100vh; min-width: 100vw; display: grid; grid-template: repeat(100,1fr) / repeat(100,1fr);")
    const header = document.createElement("div");
    header.setAttribute("style",`grid-area: 1/1/12/101; background-image: url(${dark_wave_background}); background-size: 100% auto;
        background-position: center; background-repeat: no-repeat;
        background-color: black; display: grid; grid-template: auto / repeat(50, 1fr); z-index: 1;
        box-shadow: 0px 0px 8px 2px rgb(0,0,0);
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
    main_content.setAttribute("style", `grid-area: 12/1/101/101; display: grid; grid-template: repeat(50,1fr) / repeat(50, 1fr); 
        background-color: rgb(215,215,215); min-width: 0px;`);
    main_content.setAttribute("id",'main_content');
    content.appendChild(main_content);

    let globe_area = document.createElement("div");
    globe_area.setAttribute('id','globe-area');
    globe_area.setAttribute('style',`grid-area: 5/2/47/15; height: 100%; width: 100%; border: none; 
        border-radius: 5px; background-image: url(${globe_background})`);
    main_content.appendChild(globe_area);

    forecast = document.createElement("div");
    forecast.setAttribute('id', 'forecast');
    forecast.setAttribute("style", 'grid-area: 1/16/51/51; padding: 20px; background-color: white; display: grid; grid-template: repeat(100,1fr) / repeat(100,1fr);');
    main_content.appendChild(forecast);

    let search_bar = document.createElement("input");
    search_bar.setAttribute("class","search-bar");
    search_bar.setAttribute("style","grid-area: 6/5/15/98; background-color: rgb(215,215,215); border-radius: 5px; border: none; padding: 10px;");
    search_bar.type = "text";
    search_bar.placeholder = "Enter location here...";
    search_bar.addEventListener("keydown", async (event) => {
        if(event.key === "Enter") {
            let data = await getWeatherData(search_bar.value);
            console.log("data in search_bar: ");
            updateForecast(data);
        }
    });
    forecast.appendChild(search_bar);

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

    let src;
    switch(data.currentConditions.icon){
        case "snow" :
            src = snow.default;
            break;
        case "cloudy":
            src = overcast.default;
            break;
        case "rain":
            src = rain.default;
            break;
        case "wind":
            src = wind.default;
            break;
        case "partly-cloudy-day":
            src = cloudy.default;
            break;
        case "partly-cloudy-night":
            src = cloudy_night.default;
            break;
        case "clear-day":
            src = clear.default;
            break;
        case "clear-night":
            src = clear_night.default;
            break;
    }

    let location = document.createElement("div");
    location.setAttribute("class","location");
    try { location.innerHTML += `<h1> ${data.address} </h1>`; }
    catch(error) {
        location.innerHTML += `<h1> ${data.timezone} </h1>`;
    }
    location.setAttribute("style","grid-area: 1/1/10/101; display: flex; justify-content: center; align-items: center;");
    forecast.appendChild(location);

    let img = document.createElement("img");
    img.setAttribute("class","conditions-image");
    img.setAttribute("style","width: 50px; height: 50px; grid-area: 17/35/21/40;");
    img.src = src;
    forecast.appendChild(img);

    let conditions = document.createElement("div");
    conditions.setAttribute("class","conditions");
    conditions.innerHTML += `<h2>${data.currentConditions.conditions}</h2>`;
    conditions.setAttribute("style","grid-area: 30/15/41/42; display: flex; justify-content: left; align-items: center;");
    forecast.appendChild(conditions);

    let temp = document.createElement("div");
    temp.setAttribute("class","temperature");
    temp.setAttribute("style","grid-area: 15/30/21/70; display: flex; justify-content: center; align-items: end; flex-direction: row;");
    if(!scale) {
        temp.innerHTML += `<h1>${data.currentConditions.temp}°</h1>`;
        temp.innerHTML += `<h2>f</h2>`;
    }
    else {
        temp.innerHTML += `<h1>${Math.round((data.currentConditions.temp - 32)*5/9).toFixed(1)}°</h1>`;
        temp.innerHTML += `<h2>c</h2>`;
    }
    forecast.appendChild(temp);

    let temp_button = document.createElement("div");
    temp_button.setAttribute("class",'temp-button');
    if(!scale) temp_button.setAttribute("style",'grid-area: 18/70/20/80; border: 2px solid rgb(0,0,0); border-radius: 15px;');
    else temp_button.setAttribute("style",'grid-area: 18/70/20/80; border: 2px solid rgb(0,0,0); border-radius: 15px; display: flex; justify-content: right;');
    temp_button.addEventListener("click", () => {
        scale = !scale;
        updateForecast(data);
    });
    forecast.appendChild(temp_button);
    
    let temp_button_option_fahrenheit;
    let temp_button_option_celsius;
    if(!scale) {
        temp_button_option_fahrenheit = document.createElement("div");
        temp_button_option_fahrenheit.setAttribute("class",'temp_button_fahrenheit_option');
        temp_button_option_fahrenheit.setAttribute("style",'width: 60%; height: 100%; border-radius: 15px; background-color: #08db0f; display: flex; justify-content: center; align-items: center;');
        temp_button_option_fahrenheit.innerHTML += `<p font-size: 0.5rem;>°f</p>`;
        temp_button.appendChild(temp_button_option_fahrenheit);
    } else {
        temp_button_option_celsius = document.createElement("div");
        temp_button_option_celsius.setAttribute("class",'temp_button_celsius_option');
        temp_button_option_celsius.setAttribute("style",'width: 60%; height: 100%; border-radius: 15px; background-color: #08db0f; display: flex; justify-content: center; align-items: center;');
        temp_button_option_celsius.innerHTML += `<p font-size: 0.5rem;>°c</p>`;
        temp_button.appendChild(temp_button_option_celsius);
    }
    
    let feels = document.createElement("div");
    feels.setAttribute("class","feels-like");
    feels.setAttribute("style","grid-area: 30/44/41/60; display: flex; justify-content: left; align-items: center;");
    if(!scale) {
        feels.innerHTML += `<h2>Feels like ${data.currentConditions.temp}°</h2>`;
        feels.innerHTML += `<h3>f</h2>`;
    }
    else {
        feels.innerHTML += `<h2>Feels like ${Math.round((data.currentConditions.temp - 32)*5/9).toFixed(1)}°</h2>`;
        feels.innerHTML += `<h3>c</h2>`;
    }
    forecast.appendChild(feels);

    let humidity = document.createElement("div");
    humidity.setAttribute("class",'humidity');
    humidity.setAttribute("style","grid-area: 30/65/41/90; display: flex; justify-content: center; align-items: center;");
    humidity.innerHTML += `<h2>Humidity: ${data.currentConditions.humidity}</h2>`;
    forecast.appendChild(humidity);

    let chart_container = document.createElement("div");
    chart_container.setAttribute("class","chart-container");
    chart_container.setAttribute("style","grid-area: 55/10/95/95; border-radius: 5px; overflow: hidden;");
    forecast.appendChild(chart_container);

    let chart_canvas = document.createElement("canvas");
    chart_canvas.setAttribute("class", "chart-area");
    chart_container.appendChild(chart_canvas);

    const labels = data.days.map(day => day.datetime);

    const temps = data.days.map(day =>
        scale
            ? Math.round(((day.temp - 32) * 5 / 9) * 10) / 10
            : day.temp
    );

    const customCanvasBackgroundColor = {
        id: "customCanvasBackgroundColor",
        beforeDraw: (chart, args, options) => {
            const { ctx } = chart;
            ctx.save();
            ctx.globalCompositeOperation = "destination-over";
            ctx.fillStyle = options.color || "#99ffff";
            ctx.fillRect(0, 0, chart.width, chart.height);
            ctx.restore();
        },
    };

    new Chart(chart_canvas, {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: scale ? "Temperature (°C)" : "Temperature (°F)",
                    data: temps,
                    tension: 0.4,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                customCanvasBackgroundColor: {
                    color: "rgb(215, 215, 215)",
                },
                legend: {
                    display: false,
                },
            },
            scales: {
                x: {
                    grid: { display: false },
                    border: { display: false },
                    ticks: {
                        font: {weight: "bold"},
                    },
                },
                y: {
                    grid: { display: false },
                    border: { display: false },
                    ticks: {
                        font: {weight: "bold"},
                    },
                },
            },
        },
        plugins: [customCanvasBackgroundColor],
    });
}

export function onGlobeClick(callback) {
    globe.on('click', (e) => callback(e.lngLat));
}

export function putLoadingScreen() {
    forecast.replaceChildren();
    let loading_screen = document.createElement("div");
    loading_screen.setAttribute("class",'loading-screen');
    loading_screen.setAttribute("style",'grid-area: 30/10/80/90; display: flex; justify-content: center; align-items: up;');
    loading_screen.innerHTML += `<h1>Loading...</h1>`;
    forecast.appendChild(loading_screen);
}

export function showInvalidLocationError() {
    forecast.replaceChildren();
    let error = document.createElement("div");
    error.setAttribute("class",'loading-screen');
    error.setAttribute("style",'grid-area: 30/10/80/90; display: flex; justify-content: center; align-items: center;');
    error.innerHTML += `<h1>Invalid Location!</h1>`;
    forecast.appendChild(error);
}