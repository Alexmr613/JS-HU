let productos =[

    {
        id : 5,
        nombre: "Lechuga",
        precio: 5000,
        categoria: "Verduras"

        
    },
    {
        id : 3,
        nombre: "Tomate",
        precio: 3000,
        categoria: "Legumbre"
        
    },
    {
        id : 5,
        nombre: "Ajo",
        precio: 1000,
        categoria: "Sazonador"
        
    },

] 

function validarProducto(producto){

    if(typeof producto.id !== "number"){
        console.log("ID inválido");
        return false;
    }

    if(typeof producto.nombre !== "string" || producto.nombre.trim() === ""){
        console.log("Nombre inválido");
        return false;
    }

    if(typeof producto.precio !== "number" || producto.precio <= 0){
        console.log("Precio inválido");
        return false;
    }

    return true;
}


const mySet = new Set([1,2,3,4,5,6,5,3]);

mySet.add(8)
mySet.add(3)
//console.log(mySet)
mySet.delete(5)

//console.log(mySet)
//console.log(mySet.has(8))

for(let i of mySet){
    //console.log(i)

}

const myMap = new Map();

productos.forEach((producto) => {
    myMap.set(producto.categoria, producto.nombre);
});

console.log("MAP:");

myMap.forEach((valor, clave)=>{
    console.log(`Clave: ${clave} -> Valor: ${valor}`);
});
console.log(myMap)

// ============================
// RECORRER OBJETOS
// ============================

console.log("PRODUCTOS:");

for(let producto of productos){

    if(validarProducto(producto)){

        for(let clave in producto){
            console.log(clave, producto[clave]);
        }

    } else {
        console.log("Producto inválido");
    }

    console.log("----------------");
}