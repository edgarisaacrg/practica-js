

const buscarPokemon = async (nombre) => {
    try {
        console.log("Buscando al pokemon con nombre:",nombre,"en la base de datos...")

        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/"+nombre)

        if (!respuesta.ok)
            throw new Error("Pokemon no encontrado: "+ nombre)

        const datos = await respuesta.json()
        console.log("---------------")
        console.log(datos);
        console.log("---------------")
        console.log("Nombre: " + datos.name);
        console.log("ID: " + datos.id);
        console.log("Tipo: " + datos.types[0].type.name);
        console.log("---------------",)

    } catch (error) {
        console.log("Error: " + error.message)
    }
}

buscarPokemon("pikachu")
buscarPokemon("mewtwo")
buscarPokemon("agumon")