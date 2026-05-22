let nombre = prompt("Digite su nombre ")
let edad = prompt("Digite su edad ")

edad = Number(edad)

if(edad.isNan == false){
    console.error("Error: Por favor, ingresa una edad válida en números.")
    alert("Error: Por favor, ingresa una edad válida en números.")
}

if(edad < 18 ){
    alert(`Hola ${nombre}, eres menor de edad ¡Sigue aprendiendo y disfrutando del codigo!`)
    console.log(`Hola ${nombre}, eres menor de edad ¡Sigue aprendiendo y disfrutando del codigo!`)

}

else{
   alert (`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
   console.log(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
}