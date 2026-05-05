// traigo express
import express from "express"


// creo servidor
const app = express()

// puerto del servidor
const port = 4000



// array usuarios
const usuarios = [

{
id:1,
nombre:"Ana",
edad:28,

domicilio:{
pais:"España",
ciudad:"Madrid"
},

activo:true
},

{
id:2,
nombre:"Luis",
edad:34,

domicilio:{
pais:"España",
ciudad:"Barcelona"
},

activo:false
},

{
id:3,
nombre:"Sofia",
edad:22,

domicilio:{
pais:"España",
ciudad:"Sevilla"
},

activo:true
},

{
id:4,
nombre:"Carlos",
edad:30,

domicilio:{
pais:"España",
ciudad:"Madrid"
},

activo:true
},

{
id:5,
nombre:"Elena",
edad:19,

domicilio:{
pais:"España",
ciudad:"Valencia"
},

activo:false
},

{
id:6,
nombre:"Javier",
edad:41,

domicilio:{
pais:"España",
ciudad:"Barcelona"
},

activo:true
}

]



// ruta principal
app.get("/",(req,res)=>{

res.send("Servidor funcionando")

})



// ejercicio 1 usuarios activos
app.get("/usuarios/activos",(req,res)=>{


// filtro solo activos
const activos =
usuarios.filter(
usuario=>usuario.activo===true
)


// devuelvo resultado
res.json(activos)


})

// ejercicio 2 nombres y ciudades
app.get("/usuarios/nombres-ciudades",(req,res)=>{


// recorro usuarios y transformo cada uno
const lista =
usuarios.map(
usuario =>
usuario.nombre +
" - " +
usuario.domicilio.ciudad
)


// devuelvo array
res.json(lista)


})

// función para agrupar usuarios por ciudad
const agruparPorCiudad = () => {

  return usuarios.reduce((acumulador, usuario) => {

    // guardo la ciudad en una variable
    const ciudad = usuario.domicilio.ciudad;

    // si la ciudad no existe en el objeto la creo
    if (!acumulador[ciudad]) {
      acumulador[ciudad] = [];
    }

    // agrego el nombre del usuario en esa ciudad
    acumulador[ciudad].push(usuario.nombre);

    return acumulador;

  }, {}); // empieza con objeto vacío
};


// ruta del ejercicio 3
app.get("/usuarios/por-ciudad", (req, res) => {

  const resultado = agruparPorCiudad();

  res.json(resultado);

});
// ejercicio 4 promedio edad usuarios activos
app.get("/usuarios/promedio",(req,res)=>{


// filtro usuarios activos
const activos =
usuarios.filter(
usuario=>usuario.activo===true
)



// reduce suma todas las edades
const sumaEdades =
activos.reduce(

(acumulador,usuario)=>

acumulador + usuario.edad

,0 // arranca en 0

)



// calculo promedio
const promedio =
sumaEdades / activos.length




// res es response (respuesta)
// json devuelve el resultado en formato json
res.json({promedio})


})

// prender servidor
app.listen(port,()=>{

console.log(
"Servidor funcionando puerto",
port
)

})