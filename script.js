import { requestdata, requestLatitudLongitud, weatherCode } from "./funciones_request.js";


const boton = document.querySelector("#boton")
const entrada = document.querySelector("#entrada")
boton.addEventListener("click", () => infoLeft(entrada.value))

/* descripcion sera como una grid pero hazla con un ul en el html y le agregas il con un for y le metes los datos asi como haras con los dias */
const ciudadAMostrar = document.querySelector("#ciudad")
const temperaturaAMostrar = document.querySelector("#temperatura")
const descripcionAMostrar = document.querySelector("#descripcion")
const diasAMostrar = document.querySelector("#proximo")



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

    diasAMostrar.innerHTML = ""


    /*proximos dias*/
    for (let i = 0; i < 7; i += 1) {
        const elemento = document.createElement("div")
        if (i === 0) {
            const zero = document.createElement("h2")
            zero.textContent = "Clima proximos 7 dias"
            zero.classList.add("clima")
            diasAMostrar.appendChild(zero)
        }
        elemento.classList.add("tarjeta")
        elemento.id = `dia-${i}`
        const fecha = objeto2.daily.time[i]

        const dia = new Date(fecha + "T00:00")
        const bonito = dia.toLocaleDateString("es-CL", {
            weekday: "long",  
            day: "numeric",  
        });
        const temperatura2Max = objeto2.daily.temperature_2m_max[i]
        const temperatura2Min = objeto2.daily.temperature_2m_min[i]
        const codigoClima = objeto2.daily.weather_code[i]

        const one = document.createElement("h4")
        const two = document.createElement("h4")
        const three = document.createElement("h4")
        const four = document.createElement("h4")
        one.textContent = `Fecha: ${bonito}`
        two.textContent = `Temperatura maxima: ${temperatura2Max}`
        three.textContent = `Temperatura minima: ${temperatura2Min}`
        four.textContent = `Condicion: ${weatherCode(codigoClima)}`

        elemento.appendChild(one)
        elemento.appendChild(two)
        elemento.appendChild(three)
        elemento.appendChild(four)

        diasAMostrar.appendChild(elemento)





    }



}

