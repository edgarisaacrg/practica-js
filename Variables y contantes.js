const nombre = "Edgar Ramos"
let edad = 23
let tengoTitulo = false //Todavia no lo tengo
let msgTitulo = tengoTitulo ? "tengo titulo" : "no tengo titulo"

console.log(
    "Hola soy ", nombre," tengo ", edad, " años y ", msgTitulo 
)

//-------------------------------------------------------
const puedeprogramar = (niveldeganas) => {
    if (niveldeganas > 50) return "Puede trabajar"
    else return "Sigue estudiando"
}

console.log(puedeprogramar(50))
//-------------------------------------------------------
const skills = ["Logica","Ganas","BuenoPaLosChingadazos"]
console.log(skills[1])
skills.push("javascript")
console.log(skills)

//-------------------------------------------------------

const perfil = {
    nombre: "Edgar Ramos",
    nivel: "junior",
    contratable: true //Obviously
}

console.log(
    "El dev ", perfil.nombre, "es nivel ",perfil.nivel," y esta listo para unirse al equipo?: ", perfil.contratable
)

//-------------------------------------------------------

const precioProductos = [10,20,30]

const precioFinal = precioProductos.map ((precio) => {
    return precio + 5
})

console.log(precioFinal)

//-------------------------------------------------------

// 1. Creamos un elemento nuevo (una etiqueta h1)
const miTitulo = document.createElement("h1");

// 2. Le ponemos texto adentro
miTitulo.innerText = "¡HOLA EDGAR!";

// 3. Le ponemos estilo para que se vea gigante y encima de todo
miTitulo.style.position = "fixed";
miTitulo.style.top = "10px";
miTitulo.style.right = "10px";
miTitulo.style.color = "red";
miTitulo.style.zIndex = "9999";
miTitulo.style.backgroundColor = "white";

// 4. Lo "pegamos" en el cuerpo de la página
document.body.appendChild(miTitulo);

//-------------------------------------------------------

miTitulo.addEventListener("click", () => {
    // 1. Cambiamos el texto
    miTitulo.innerText = "¡Auch! No me toques";
    
    // 2. Cambiamos el color de fondo a negro
    miTitulo.style.backgroundColor = "black";
    
    // 3. Cambiamos el color de letra a amarillo
    miTitulo.style.color = "yellow";
});