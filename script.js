const boton = document.querySelector("#boton")
const entrada = document.querySelector("#entrada")

/* descripcion sera como una grid pero hazla con un ul en el html y le agremas il con un for y le metes los datos asi como haras con los dias */
const ciudadAMostrar = document.querySelector("#ciudad")
const temperaturaAMostrar = document.querySelector("#temperatura")

boton.addEventListener("click", () => TemperaturaCiudad(entrada.value))

async function requestLatitudLongitud(city){
    const respuesta = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=es`)
    const datos = await respuesta.json()
    return datos
}

async function requestdata(city){
    const objeto = await requestLatitudLongitud(city)
    const lista = objeto.results
    const diccio = lista[0]
    const latitude = diccio.latitude
    const longitude = diccio.longitude
    const respuesta = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`)
    const datos = await respuesta.json()
    return datos
}

async function TemperaturaCiudad(city) {
    const objeto = await requestdata(city)
    const diccio = objeto.current
    const temperatura = diccio.temperature_2m
    temperaturaAMostrar.textContent = temperatura
}
