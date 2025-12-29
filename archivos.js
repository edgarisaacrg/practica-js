const fs = require('fs').promises;

const crearArchivo = async() =>{
    try {
        const contenido = "Hola mi nombre es Edgar Ramos y este es mi primer archivo creado con Node.js"
        await fs.writeFile("miNota.txt", contenido)
        console.log("Archivo creado exitosamente")

    } catch (error) {
        console.log("Error al crear el Archivo: " + error)
    }
}

crearArchivo()