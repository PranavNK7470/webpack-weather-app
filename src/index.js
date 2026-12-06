// here's the api key, now steal my money bitch - visualcrossing-weatherapi, 577EDAJJ4FW4W7CHZKH7PASJY.
// make the ui for the loading page until the weather api responds and the general api.

import {createNewDom, onGlobeClick, updateForecast, putLoadingScreen, showInvalidLocationError} from './DOM.js';
import "./style.css";

import * as Nominatim from "nominatim-browser";

(() => {
    createNewDom();
})();

onGlobeClick(async (lngLat) => {
    console.log('coords:' + lngLat);
    putLoadingScreen();
    let address;
    try {
        address = await reverseGeocode(lngLat);
    } catch(error) {
        showInvalidLocationError();
    }
    updateForecast(await getWeatherData(address, lngLat));
});

export async function getWeatherData(address, lngLat, date_from = "" , date_to = "") {
    let fetch_url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
    let data;
    if(address === undefined){
        fetch_url += `${lngLat.lat},${lngLat.lng}`;
        console.log(fetch_url);
        let response = await fetch(fetch_url).catch((error) => {
            console.error("error: " + error);
        });
        data = response.json();
    }
    else {
        fetch_url += address;
        console.log(fetch_url);
        let response = await fetch(fetch_url).catch((error) => {
            console.error("error: " + error);
        });
        data = response.json();
    }
    return data;
}

async function reverseGeocode(lngLat) {
    let response = await Nominatim.reverseGeocode({
        lat: lngLat.lat,
        lon: lngLat.lng,
        addressdetails: true
    })

    return response.display_name;
}