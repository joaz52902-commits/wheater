import { requestdata, requestLatitudLongitud, weatherCode } from "./funciones_request.js";


const boton = document.querySelector("#boton")
const entrada = document.querySelector("#entrada")
boton.addEventListener("click", () => infoLeft(entrada.value))

/* descripcion sera como una grid pero hazla con un ul en el html y le agregas il con un for y le metes los datos asi como haras con los dias */
const ciudadAMostrar = document.querySelector("#ciudad")
const temperaturaAMostrar = document.querySelector("#temperatura")
const descripcionAMostrar = document.querySelector("#descripcion")



/*izq*/
async function infoLeft(city) {
    /* temperatura*/
    const objeto1 = await requestLatitudLongitud(city)
    const objeto2 = await requestdata(objeto1)
    const diccio = objeto2.current
    const temperatura = diccio.temperature_2m
    temperaturaAMostrar.textContent = `${temperatura} °C`

    /*ciudad*/
    const resultados = objeto1.results
    const resultados2 = resultados[0]
    const ciudad = resultados2.name
    ciudadAMostrar.textContent = ciudad

    /*descripcion*/
    descripcionAMostrar.innerHTML = "";
    const weather = diccio.weather_code
    const weatherShow = weatherCode(Number(weather))
    const pais = resultados2.country
    const habitantes = resultados2.population
    
    const elemento1 = document.createElement("li")
    const elemento2 = document.createElement("li")
    const elemento3 = document.createElement("li")

    elemento1.textContent = `Condicion: ${weatherShow}`
    elemento2.textContent = `Pais: ${pais}`
    elemento3.textContent = `Numero de habitantes: ${habitantes.toLocaleString("es-CL")}`

    descripcionAMostrar.appendChild(elemento1)
    descripcionAMostrar.appendChild(elemento2)
    descripcionAMostrar.appendChild(elemento3)



    
}

