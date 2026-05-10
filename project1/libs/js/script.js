//------
//Initial variables
//------
let lat
let long
let border
let bounds
let country
let flagCode
let iso2
let currency
let chosenIndex
let firstLoad = true
let isLoading = false
let timeoutTime = 5000
//------
//Data storage
//------
let currencyData = false
let infoData = false
let musicData = false
let weatherData = false
let locationData = false
let wikiData = false
let hospitalData = false
let airportData = false
let capitalData = false
let museumData = false
let neighbourData


let borderData
let selectData
async function applyData() {
    const results = await Promise.all([
        getDataBlock("./libs/php/getBorderData.php", { border: true }),
        getDataBlock("./libs/php/getBorderData.php", { border: false })]
    )
    borderData = results[0]
    selectData = results[1]


}
//---------
//Populated modals checkers
//---------
let isMusicPopulated = false
let isInfoPopulated = false
let isCurrencyPopulated = false
let isWeatherPopulated = false
let isWikiPopulated = false

//----
//Easy buttons 
//----
let musicButton
let infoButton
let currencyButton
let weatherButton
let wikiButton
//---------
//Svg's
//--------

const musicIcon = '<svg xmlns="http://www.w3.org/1999/xlink" viewBox="0 0 1200 1200"><path d="M365 80l-30 791c-41-21-92-30-146-22-117 17-200 104-188 196 13 92 118 153 234 136 103-15 181-85 188-165l0 0 0-1 0-6c4-82 31-708 31-708l652-67-29 563c-42-23-96-34-152-26-116 16-200 104-187 196 13 92 118 153 234 136 105-15 184-88 188-170l0 0c2-101 39-950 40-980L365 80z"/></svg>'
const infoIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 10a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0V11a1 1 0 0 0-1-1Zm0-4a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 12 6Z"/></svg>'
const currencyIcon = '<svg viewBox="0 0 48 48" fill="none" stroke="black" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M19 16l5 6 5-6 M9 14c0 0 7.5-11.5 20.5-7 13 4.5 12.5 17.5 12.5 17.5 M39 34c0 0-6 11-19.5 7.5C6 38 6 24 6 24 M42 8v16 M6 24v16 M18 28h12 M18 22h12 M24 22v12"/></svg>'
const weatherIcon = '<svg  viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" fill="none"><path fill="#000000" fill-rule="evenodd" d="M92.603 56.375a38.999 38.999 0 0 1 41.38 23.584c-.262.063-.523.13-.783.2a6 6 0 0 0-4.242 7.348 6 6 0 0 0 7.348 4.243 22.002 22.002 0 0 1 26.747 27.636A22.003 22.003 0 0 1 142 135H28.518a35.006 35.006 0 0 1 32.313-28.933 6 6 0 1 0-.743-11.976c-.36.022-.72.048-1.08.079a39.001 39.001 0 0 1 33.595-37.795ZM47.032 96.796a51 51 0 0 1 99.492-17.494 33.995 33.995 0 0 1 24.349 15.743A34 34 0 0 1 142 147H22a6 6 0 0 1-5.995-6.24 6.034 6.034 0 0 1-.002-.241 47.002 47.002 0 0 1 31.029-43.723Z" clip-rule="evenodd"/></svg>'
const locationIcon = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2c-4.4 0-8 3.6-8 8 0 5.4 7 11.5 7.3 11.8.2.1.5.2.7.2.2 0 .5-.1.7-.2.3-.3 7.3-6.4 7.3-11.8 0-4.4-3.6-8-8-8zm0 17.7c-2.1-2-6-6.3-6-9.7 0-3.3 2.7-6 6-6s6 2.7 6 6-3.9 7.7-6 9.7zM12 6c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="#0D0D0D"/></svg>'
const wikiIcon = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m15.562 19.478-3.07-7.238q-.258.51-1.652 3.182t-2.068 4.057c-.051.006-.11.009-.17.009-.041 0-.082-.002-.122-.005h.005c-.019.001-.04.001-.062.001-.075 0-.15-.006-.222-.018l.008.001q-.854-2.01-2.662-6.114t-2.704-6.209c-.193-.428-.425-.796-.699-1.128l.007.008c-.315-.396-.669-.741-1.063-1.035l-.015-.011c-.287-.248-.653-.411-1.055-.447l-.007-.001q0-.052-.005-.25t-.005-.282h6.073v.521c-.301.018-.582.077-.846.173l.021-.007c-.275.092-.508.246-.692.447l-.001.001c-.104.103-.168.246-.168.403 0 .096.024.187.066.266l-.002-.003q.271.614 2.255 5.2t2.453 5.626q.32-.635 1.458-2.776t1.364-2.578q-.198-.406-1.313-2.926t-1.416-3.073q-.396-.72-2.094-.74v-.523l5.343.01v.49c-.012 0-.026 0-.04 0-.345 0-.667.096-.942.263l.008-.005q-.349.24-.13.72.344.73.906 1.974t.895 1.953q1.146-2.229 1.802-3.781.25-.573-.103-.826c-.34-.178-.742-.282-1.169-.282-.061 0-.121.002-.181.006h.008c.007-.065.011-.14.011-.216 0-.015 0-.03 0-.045v.002-.25q.666 0 1.776-.005l2.834-.015v.51c-.457.016-.882.142-1.253.351l.014-.007c-.382.203-.697.486-.931.828l-.006.009-2.219 4.604q.135.344 1.328 3.021t1.266 2.854l4.594-10.593c-.103-.271-.282-.494-.511-.648l-.005-.003c-.193-.143-.419-.256-.663-.324l-.015-.004c-.17-.043-.369-.071-.572-.08h-.006v-.524l4.792.042.01.021-.01.458c-.965.014-1.782.633-2.089 1.495l-.005.016q-5.482 12.666-5.824 13.447z"/></svg>'
//----------
//Commonly used strings
//----------
const infoString = 'Rest countries and personal server'
const defaultCountry = "United Kingdom"
const defaultCode = "GBR"
const defaultCode2 = "GB"

//---------------
//Helper functions
//----------------
//TODO: Implement this more
function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1)
}
//-----
//Helper functions
//-------
function toastAlert(message) {
    const html = `
        <div class="toast" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-body">${message}</div>
        </div>
        `
    //Create jquery object so I can show and remove it
    const $toast = $(html)

    $(".toast-container").append($toast)

    //Take JQuery element and make it usuable for bootstrap
    const toast = $toast[0]
    const bootToast = new bootstrap.Toast(toast)
    bootToast.show()
    //When toast dissapears remove it from the DOM to stop memory leaks 
    $toast.on('hidden.bs.toast', function () {
        $(this).remove()
    })
}

async function initialise() {
    //Allows all loading to happen concurrently to speed it up
    isLoading = true
    try {
        await Promise.all([
            initialiseButtons(),
            initialiseChoices(),
            initialiseListeners(),
            create()]
        ).then(() => {
            $("#preloader").hide()
        })
    } catch (error) {
        toastAlert("Something went wrong when initialising")
    } finally {
        isLoading = false
    }
}
async function create() {
    try {
        clear()
        await loadFlag()
        createBorder()
        //Sets select bar to current country
        $("#countries").val(flagCode ?? defaultCode)
        await getMarkerData()
        addMarkers()
    } catch {
        toastAlert("Couldn't load map data")
    }


}
async function loadMap() {
    try {
        locationData = await getDataBlock("./libs/php/getCountry.php", { lat: lat, long: long }, "Open Cage", false, "POST")
        if (locationData?.status?.name == "ok") {
            const data = locationData?.["data"]?.[0] || null
            flagCode = data?.["components"]?.["ISO_3166-1_alpha-3"] || defaultCode
            iso2 = borderData[flagCode]?.["properties"]?.["iso_a2"] || defaultCode2
            country = borderData?.[flagCode]?.["properties"]?.["name"] || defaultCountry


        } else {
            flagCode = defaultCode
            iso2 = defaultCode2
            country = defaultCountry
        }
        //For first load
        await initialise()
    } catch (error) {
        toastAlert("error while loading map initially")
    } finally {
        firstLoad = false
    }

}

function clear() {
    //Removes border before new border loaded
    if (border) {
        map.removeLayer(border)
    }
    try {
        //Reset data
        infoData = false
        musicData = false
        weatherData = false
        locationData = false
        wikiData = false
        hospitalData = false
        airportData = false
        capitalData = false
        museumData = false

        //Populated modals checkers reset
        isMusicPopulated = false
        isInfoPopulated = false
        isCurrencyPopulated = false
        isWeatherPopulated = false
        isWikiPopulated = false
        //If first load don't remove the things which don't exist yet
        if (!firstLoad) {
            $("#flag").empty()

            //Clear modal contents
            //Music
            $("#music-list-body").empty()
            //Info 
            $("#info-list-title").empty()
            $("#info-list-body").empty()
            //Currency
            $("#currency-list").empty()
            //Weather
            $("#weather-list").empty()
            //Wikipedia
            $("#wiki-list").empty()

            //Clears markers
            hospitalCluster?.clearLayers()
            airportCluster?.clearLayers()
            capitalCluster?.clearLayers()
            museumCluster?.clearLayers()

        }
    } catch (error) {
        toastAlert("Failed to retrieve one of the buttons" + error)
    }

}
//Rest countries goes down often so I need to inform the user
function errorOut(name, result) {
    let message
    if (result?.["statusText"] === "timeout") {
        message = `${name}'s API is not responding and timed out\n`
    } else if (result?.["status"]?.["code"] === 500) {
        message = `- ${name} is not responding \n`
    }
    if (message) {
        toastAlert(`${message} , please try refreshing or trying again later`)
    }
}


//--------------------
//Sets up the map
//--------------------

const map = L.map('map').setView([62.505, -0.09], 0.5)
const normal = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy  <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map)
//This API key only works for georgedurnan.co.uk so it is ok to be exposed
const satellite = L.tileLayer('https://api.maptiler.com/maps/hybrid/256/{z}/{x}/{y}.jpg?key=kMVnonfJnxiBZsNl4KEK', {
    maxZoom: 19,
    attribution: '&copy <a href="https://www.maptiler.com/copyright/">MapTiler</a> | &copy <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
})

const maps = { Normal: normal, Satellite: satellite }
//------------
//Overlay intialization
//------------
let hospitalCluster = L.markerClusterGroup()
let airportCluster = L.markerClusterGroup()
let museumCluster = L.markerClusterGroup()
let capitalCluster = L.markerClusterGroup()

const overlays = {
    Hospitals: hospitalCluster,
    Airports: airportCluster,
    Capital: capitalCluster,
    Museums: museumCluster

}
L.control.layers(maps, overlays, {
    position: 'topleft'
}).addTo(map)
//-----------------
//Retreives the location
//-----------------

async function load() {
    await applyData()
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error)
    } else {
        locationFail("Geolocation not supported by this browser so defaulted to UK")
    }
}

//If location found

function success(position) {
    lat = position.coords.latitude
    long = position.coords.longitude
    loadMap()
    //These PHP's have internal timeouts as they have to call other services if they fail
}
//If no location found
function error() {
    locationFail("Failed to find a location defaulted to UK")

}
//Location not supported
function locationFail(message) {
    lat = 51.5
    long = -0.1
    loadMap()
    toastAlert(message)
}

//-----------
//Creates the border
//-----------
function createBorder() {
    //Defaults to UK
    border = L.geoJSON(borderData?.[flagCode] ?? borderData[defaultCode], {
        style: {
            fillColor: "yellow",
            color: "blue",
            weight: 1.5,
            fillOpacity: 0.2,
        }
    })
    map.addLayer(border)


    bounds = border.getBounds()


    map.fitBounds(bounds, {
        padding: [50, 50],
        duration: 2,
    })
}
//----
//Country select
//-------
const initialiseChoices = () => {
    const rows = []
    let chosenIndex
    for (let i = 0; i < selectData.length; i++) {
        //Ensures the selected country in the form is the current country
        if (selectData[i].name === country) {
            chosenIndex = i
        }

        rows.push(
            $("<option>", {
                value: selectData[i].value,
                text: selectData[i].name,
            })
        )
    }

    $("#countries").append(rows)
    document.getElementById("countries").selectedIndex = chosenIndex || 0

}

//-------
//Easy buttons
//-------
async function initialiseButtons() {
    musicButton = L.easyButton(
        //Button icon
        musicIcon,
        async function () {
            if (isMusicPopulated == false) {
                $("#music-inner").hide()
                $("#music-loading").show()
                $("#music-title").text(country)
                new bootstrap.Modal(document.getElementById('musicModal')).show()
                if (musicData == false) {
                    musicData = await getDataBlock("libs/php/getTopTrack.php", { country: country }, "Last FM")
                }
                //If request timed out or if request failed
                if (musicData == null || musicData["status"]["code"] !== "200" || musicData["tracks"]["track"].length == 0) {
                    $("#music-list").hide()
                    $("#music-message").show()
                } else {
                    $("#music-list").show()
                    $("#music-message").hide()
                    const data = musicData["tracks"]["track"]
                    //If data is less than 10
                    let newRows = []
                    for (let index = 0; index < 10 && index < data.length; index++) {
                        const song = data[index]
                        const row = $("<tr>")
                        const musicClass = "music-no p-1 d-flex align-items-center justify-content-center text-white bg-success rounded mx-auto fw-bold"
                        const diamondNo = $(`<div class='${musicClass}'>`).html("<h6 class='m-0'>" + (index + 1) + "</h6>")
                        row.append($("<td>").append(diamondNo))
                        row.append($("<td>").text(song?.["name"] ?? "No title data"))
                        row.append($("<td>").text(song?.["artist"]?.["name"] ?? "No artist data"))
                        newRows.push(row)
                    }
                    //ensures new rows is no t emoety 
                    if (newRows.length > 0) {
                        $("#music-list-body").append(newRows);
                    }
                }
                $("#music-inner").show()
                $("#music-loading").hide()
                isMusicPopulated = true
            } else {
                new bootstrap.Modal(document.getElementById('musicModal')).show()
            }

        },
        //Tool tip
        "Music Country Information"
    ).addTo(map)
    infoButton = L.easyButton(
        //Icon of button
        infoIcon,
        async function () {
            if (isInfoPopulated == false) {
                $("#info-inner").hide()
                $("#info-loading").show()
                $("#info-title").text(country)
                new bootstrap.Modal(document.getElementById('infoModal')).show()
                if (infoData == false) {
                    infoData = await getDataBlock("libs/php/getCountryInfo.php", { country: iso2 }, infoString, true)
                }
                if (infoData == null || infoData["status"]["code"] !== "200") {
                    $("#info-table").hide()
                    $("#info-message").show()
                } else {
                    $("#info-table").show()
                    $("#info-message").hide()
                    const data = infoData?.["data"]
                    const currencies = Object.values(data?.["currencies"] ?? {})
                    const symbol = currencies[0]?.symbol ?? "No symbol data"
                    const name = currencies[0]?.name ?? "No name data"
                    $("#info-capital").text(data?.["capital"] ?? "No capital data")
                    $("#info-drive").text(capitalizeFirstLetter(data?.["car"]?.["side"] ?? "No driving data"))
                    $("#info-continent").text(data?.["continents"]?.[0] ?? "No continent data")
                    $("#info-population").text(data?.["population"] ? numeral(data?.["population"]).format('0,0') : "No population data")
                    $("#info-currency").text(capitalizeFirstLetter(name))
                    $("#info-symbol").text(symbol)
                    $("#info-list-title").text(`Neighbours`)
                    if (data?.["borders"]) {
                        let newRows = []
                        for (let index = 0; index < data["borders"].length; index++) {
                            try {
                                let name = borderData[data["borders"][index]]?.properties?.name
                                if (!name) {
                                    const neighbour = await getDataBlock("libs/php/getCountryInfo.php", { country: data["borders"][index] }, infoString, true)
                                    name = neighbour?.["data"]?.["name"]?.["common"] ?? "Unknown neighbour"
                                }
                                newRows.push($("<li>").text(name ?? "Unknown neighbour"))

                            } catch (e) {
                                toastAlert("Something went wrong while retrieving neighbours")
                            }


                        }
                        if (newRows.length > 0) {
                            $("#info-list-body").append(newRows)

                        }
                    } else {
                        $("#info-list-body").text("None")
                    }
                }
                $("#info-inner").show()
                $("#info-loading").hide()
                isInfoPopulated = true
            } else {
                new bootstrap.Modal(document.getElementById('infoModal')).show()
            }

        },
        //Tool tip
        "Country information"
    ).addTo(map)
    currencyButton = L.easyButton(
        //Icon of button
        currencyIcon,
        async function () {
            if (isCurrencyPopulated == false) {
                $("#currency-inner").hide()
                $("#currency-loading").show()
                $("#currency-title").text(country)
                new bootstrap.Modal(document.getElementById('currencyModal')).show()
                if (infoData == false) {
                    infoData = await getDataBlock("libs/php/getCountryInfo.php", { country: iso2 }, infoString, true)
                }
                if (currencyData == false) {
                    currencyData = await getDataBlock("libs/php/getCurrency.php", {}, "OpenCurrencyExchange")
                    if (currencyData?.["backup"]) {
                        toastAlert("Currency back up used openCurrencyExchange failed")
                    }
                }
                if (infoData == null || currencyData == null || currencyData?.["status"]?.["code"] !== "200" || infoData?.["status"]?.["code"] !== "200") {
                    $("#currency-table").hide()
                    $("#currency-message").show()
                } else {

                    const data = currencyData?.["data"]
                    const currency = Object.keys(infoData["data"]["currencies"])[0]
                    const currencies = Object.values(infoData?.["data"]?.["currencies"])
                    const symbol = currencies?.[0]?.symbol ?? "No symbol data"
                    const name = currencies?.[0]?.name ?? "No name data"

                    $("#currency-name").text(capitalizeFirstLetter(name))
                    $("#currency-symbol").text(symbol)
                    $("#currency-code").text(currency ?? "No currency code")
                    $("#currency-rate").text(data?.[currency] != null ? numeral(data[currency]).format('0,0.00') : "No currency rate"
                    )
                    $("#currency-table").show()
                    $("#currency-message").hide()
                }
                $("#currency-inner").show()
                $("#currency-loading").hide()
                isCurrencyPopulated = true
            } else {
                // Show the currency modal popup window
                new bootstrap.Modal(document.getElementById('currencyModal')).show()
            }

        },
        //Tool tip
        "Currency Country Information"
    ).addTo(map)
    weatherButton = L.easyButton(
        //Icon of button
        weatherIcon,
        async function () {
            if (isWeatherPopulated == false) {
                $("#weather-inner").hide()
                $("#weather-loading").show()
                $("#weather-title").html("Weather in ...")
                new bootstrap.Modal(document.getElementById('weatherModal')).show()
                if (weatherData == false) {
                    weatherData = await getDataBlock("libs/php/getWeather.php", { lat: lat, long: long }, "OpenWeather")
                }
                if (infoData == false) {
                    infoData = await getDataBlock("libs/php/getCountryInfo.php", { country: iso2 }, infoString, true)

                }
                if (weatherData == null || weatherData["status"]["code"] !== "200") {
                    //Hides the table if request fails
                    $("#weather-table").hide()
                    $("#weather-message").show()
                    $("#weather-title").html(`Weather in ${country}`)

                } else {
                    const data = weatherData["data"]
                    //Deletes message and shows table if response succeeds
                    //Defaults to sunny image
                    $("#weather-icon").html(`<img src="https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon ?? "01d"}@4x.png">`)

                    $("#weather-table").show()
                    $("#weather-message").hide()

                    $("#weather-name").text(data?.["weather"]?.[0]?.["main"] ?? "No weather data")
                    $("#weather-desc").text(capitalizeFirstLetter(data?.["weather"]?.[0]?.["description"] ?? "No description data"))
                    $("#weather-temp").text(((data?.["main"]?.["temp"] != null ? ((numeral(data["main"]["temp"]).format('0') + "°C")) : "No temperature data")))
                    $("#weather-speed").text(data?.["wind"]?.["speed"] != null ? `${numeral(data["wind"]["speed"]).format('0.0')} mph wind` : "No wind speed data")
                    $("#weather-title").html(infoData?.["data"]?.["capital"] ? 'Weather in ' + infoData["data"]["capital"] : country)
                }
                $("#weather-inner").show()
                $("#weather-loading").hide()
                isWeatherPopulated = true
            } else {
                new bootstrap.Modal(document.getElementById('weatherModal')).show()

            }
        },
        //Tool tip
        "Weather Country Information"
    ).addTo(map)
    //Wiki button
    wikiButton = L.easyButton(
        //Icon of button
        wikiIcon,
        async function () {
            if (isWikiPopulated == false) {
                $("#wiki-inner").hide()
                $("#wiki-loading").show()
                $("#wiki-title").text(country)
                new bootstrap.Modal(document.getElementById('wikiModal')).show()
                if (wikiData == false) {
                    wikiData = await getDataBlock("libs/php/getWikipedia.php", { country }, "Wikipedia", true)
                }
                if (wikiData == null || wikiData["status"]["code"] !== "200" || wikiData["data"].length == 0) {
                    $("#wiki-list").hide()
                    $("#wiki-message").show()
                } else {
                    $("#wiki-list").show()
                    $("#wiki-message").hide()
                    const data = wikiData["data"]
                    let count = 0
                    //Incase wikipedia has less results
                    let newRows = []
                    for (let index = 0; index < 5 && index < data.length; index++) {
                        const image = data[index]?.["thumbnail"]?.["source"] ?? "./libs/images/wikipedia-logo.png"
                        const imageDesc = data[index]?.["thumbnail"]?.["pageimage"] ?? "Wikipedia logo"
                        const wikiClass = "card mb-4 mx-auto border-0 shadow-sm"
                        const imgClass = "card-img-top object-fit-cover mx-auto d-block w-75 h-25"
                        newRows.push(`
                            <div class="${wikiClass}"> 
                                    <img class="${imgClass}" src="${image}" alt="${imageDesc}"></img>
                                <div class="card-body text-center">
                                    <a href="${data?.[index]?.["fullurl"] ?? "https://www.wikipedia.org/"}" target="_blank">
                                        <h5 class="card-title">${data?.[index]?.["title"] ?? "No title"}
                                    </a>
                                    <h6 id="card-text">${data?.[index]?.["extract"] ?? "No description"}</h6>
                                </div>
                            </div>`
                        )

                    }
                    if (newRows.length > 0) {
                        $("#wiki-list").append(newRows)
                    }
                }
                $("#wiki-inner").show()
                $("#wiki-loading").hide()
                isWikiPopulated = true
            } else {
                new bootstrap.Modal(document.getElementById('wikiModal')).show()

            }
        },
        //Tool tip
        "wiki Country Information"
    ).addTo(map)

}
//----------
//Listeners
//----------

async function getCoords() {
    const roughCenter = L.geoJSON(borderData?.[flagCode] ?? borderData[defaultCode]).getBounds().getCenter()
    //Finds capital of selected country
    const coords = await getDataBlock("libs/php/getFeature.php", { code: iso2, feature: "PPLC", limit: 1 }, "GeoNames Capital", false, "POST")
    //If succeeds pin is based on capital from data
    try {
        if (coords?.status?.code == 200) {
            const data = coords["data"]
            lat = data[0]["lat"]
            long = data[0]["lng"]
        } else {
            //If it fails it reverts to base 
            toastAlert("No capital found coordinates set to rough center of country")
            //If capital not found reverts to center of country
            lat = roughCenter.lat
            long = roughCenter.lng
        }

    } catch (error) {
        toastAlert("Something went wrong coordinates set to London")
        lat = 51.4929
        long = 0.1215
    }
    //Will always set loading to false after create is done
    try {
        await create()
    } finally {
        isLoading = false
    }


}
function initialiseListeners() {
    $("#countries").on("change", function (event) {
        if (isLoading) {
            //Sets selected index back if they moved them too quickly
            this.selectedIndex = chosenIndex
            toastAlert("Switched countries too quickly slow down")
            return
        }
        //Locks the loading in
        isLoading = true
        country = $(this).find("option:selected").text()
        chosenIndex = this.selectedIndex
        flagCode = $(this).val()
        iso2 = borderData[flagCode]?.["properties"]?.["iso_a2"] || defaultCode2
        getCoords()
    })
    //Switches country when country clicked
    map.on('click', async function (event) {
        //Stops rapid clicking causes errors
        if (isLoading) {
            toastAlert("Moved too quickly")
            return
        }
        isLoading = true
        lat = event.latlng.lat
        long = event.latlng.lng
        //If you click a country on a different map it will adjust the longitude
        while (long > 180 || long < -180) {
            if (long > 180) {
                long -= 360
            } else {
                long += 360
            }
        }
        try {
            const result = await getDataBlock("./libs/php/getCountry.php", { lat: lat, long: long }, "Cage", false, "POST")
            //If country isn't found it doesn't change anything
            if (result?.status?.code == 200) {
                //Kosovo exception
                let code
                if (result?.data[0]?.["components"]?.country_code == "xk") {
                    code = "XKX"
                } else {
                    code = result?.data[0]?.["components"]?.["ISO_3166-1_alpha-3"]
                }

                if (code == flagCode) {
                    toastAlert("Selected current country")
                    isLoading = false
                    return
                }
                //Checks if we have the code in our data
                if (borderData?.[code]) {
                    country = borderData[code]["properties"]["name"]
                    flagCode = code
                    iso2 = borderData[flagCode]?.["properties"]?.["iso_a2"] || defaultCode2
                    getCoords()
                } else {
                    toastAlert("Unknown country clicked")
                    isLoading = false
                }
                //If it returns negative on finding a country
            } else {
                toastAlert("Non country clicked")
                isLoading = false
            }
        } catch (error) {
            toastAlert("Something went wrong with selecting a country")
            isLoading = false
        }

    })


}


//------
//Data loaders
//------
//
async function getDataBlock(url, data = {}, name, info = false, type = "GET") {
    try {
        const result = await $.ajax({
            url: url,
            type: type,
            dataType: "json",
            data: data,
            timeout: timeoutTime
        })
        if (info) {
            if (result?.["server"]) {
                toastAlert("Rest countries API failed fell back to personal API")
            }
        }
        errorOut(name, result)
        return result
    } catch (error) {
        errorOut(name, error);
        return null
    }

}
async function getMarkerData() {
    //Ensures all marker data runs concurerently
    try {
        const results = await Promise.all([
            getDataBlock("libs/php/getFeature.php", { code: iso2, feature: "hospital", limit: 50 }, "GeoName - Hospital", false, "POST"),
            getDataBlock("libs/php/getFeature.php", { code: iso2, feature: "airport", limit: 50 }, "GeoName - Airport", false, "POST"),
            getDataBlock("libs/php/getFeature.php", { code: iso2, feature: "museum", limit: 50 }, "GeoName - Museum", false, "POST"),
            getDataBlock("libs/php/getFeature.php", { code: iso2, feature: "PPLC", limit: 1 }, "GeoName - Capital", false, "POST")
        ]);
        //Gets data from results if they passed
        [hospitalData, airportData, museumData, capitalData] = results
    } catch (error) {
        toastAlert("Error getting marker data")
    }


}
//----
//Flag
//----
async function loadFlag() {
    if (infoData == false) {
        infoData = await getDataBlock("libs/php/getCountryInfo.php", { country: iso2 }, infoString, true)

    }
    const flagClass = "img-fluid rounded shadow-sm w-100 d-block h-auto"
    //Changes Iranian flag to non authoritarian flag
    if (country && country == "Iran") {
        $("#flag").html(`<img class="${flagClass}" src="https://cdn.britannica.com/77/282777-050-1C34DFF8/Historical-Flag-of-Iran-before-1979-Revolution.jpg" alt="Flag of Iran">`)
    } else {
        const unknown = "https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png"
        $("#flag").html(`<img class="${flagClass}" src="${infoData?.["data"]?.["flags"]?.["png"] || unknown}" alt="Flag of ${country}">`)
    }

}

//----
//Markers
//------
function addMarkers() {
    addMarkersToMap(hospitalData, hospitalCluster, "fa-hospital", "yellow")
    addMarkersToMap(airportData, airportCluster, "fa-plane", "red")
    addMarkersToMap(capitalData, capitalCluster, "fa-archway", "green")
    addMarkersToMap(museumData, museumCluster, "fa-museum", "orange")
}

function addMarkersToMap(data, cluster, icon, colour) {

    if (data == null) {
        return
    }
    //If there are no data entries
    const items = data?.["data"] || []

    for (let i = 0; i < items.length; i++) {

        // Latitude
        const markerLat = numeral(items[i].lat).format('0.0000')
        // Longitude
        const markerLong = numeral(items[i].lng).format('0.0000')
        // name                   
        const name = items?.[i]?.toponymName ?? "No name data"
        // Feature                   
        const feature = items?.[i]?.fclName ?? "No feature data"
        //Mouse over data
        const popUpContent =
            "Name:  " + name + "<br/>" + "Country Code:  " + feature + "<br/>" + "Latitude:  " +
            markerLat + "<br/>" + "Longitude:  " + markerLong

        const marker = L.ExtraMarkers.icon({
            prefix: "fa",
            icon: icon,
            markerColor: colour,
            shape: "square"
        })

        const pin = L.marker([markerLat, markerLong], { icon: marker })

        pin.addTo(cluster).bindPopup(popUpContent)
    }

    map.addLayer(cluster)
}
//-----
//Main
//-----
load()
