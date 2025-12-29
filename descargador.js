const fs = require('fs').promises;

const guardarPokemon = async(nombre)=>{
    try {
        
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + nombre)

        if (!respuesta.ok)
            throw new Error("Pokemon "+ nombre+"no encontrado")

        const datos = await respuesta.json()
        const textoParaGuardar = JSON.stringify(datos,null,2)

        await fs.writeFile(datos.name+".json",textoParaGuardar)

    } catch (error) {
        console.log("Error: ", error)
    }
}

guardarPokemon("pikachu")