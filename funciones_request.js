export async function  requestLatitudLongitud(city){
    const respuesta = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=es`)
    const datos = await respuesta.json()
    return datos
}

export async function requestdata(objeto){
    const lista = objeto.results
    const diccio = lista[0]
    const latitude = diccio.latitude
    const longitude = diccio.longitude
    const respuesta = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`)
    const datos = await respuesta.json()
    return datos
}

export function weatherCode(codigo) {
    let retorno = null
    if (codigo === 0 || codigo === 1) {
        retorno = "Despejado"
        return retorno
    }

    else if (codigo === 2) {
        retorno = "Parcialmente nublado"
        return retorno
    }

    else if (codigo === 3) {
        retorno = "Nublado"
        return retorno
    }
    
    else if (codigo === 45 || codigo === 48) {
        retorno = "Niebla"
        return retorno
    }

    else if (codigo === 51 || codigo === 53 || codigo === 57 || codigo === 55 || codigo === 56) {
        retorno = "Llovizna"
        return retorno
    }

    else if (codigo === 61 || codigo === 63 || codigo === 67 || codigo === 65 || codigo === 66 || codigo === 80 || codigo === 81 || codigo === 82) {
        retorno = "LLuvia"
        return retorno
    }

    else if (codigo === 71 || codigo === 73 || codigo === 75 || codigo === 77 || codigo === 85 || codigo === 86) {
        retorno = "Nieve"
        return retorno
    }

    else if (codigo === 95 || codigo === 96 || codigo === 99) {
        retorno = "Tormenta"
        return retorno
    }
}    
