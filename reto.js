
const usuario = {
    nombre: "Edgar",
    nivel: "junior"
}

const analizarUsuario = async (Usuario) =>{
    console.log("Analizando al usuario " + Usuario.nombre)
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1")
        const datos = await respuesta.json()

        console.log("Datos encontrados!")
        console.log("Nombre de la base de datos: " + datos.name)
        console.log("Email: " + datos.email)

    } catch (error) {
        console.log("Error: " + error)
    }
}

console.log(analizarUsuario(usuario))