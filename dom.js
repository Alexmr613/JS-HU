// ==========================================
// TASK 2: Selección e inspección (JS)
// ==========================================
const notaInput = document.getElementById('notaInput');
const btnAgregar = document.getElementById('btnAgregar');
const listaNotas = document.querySelector('#listaNotas');

// Loguear referencias para confirmar que existen en el DOM
console.log("--- Inspección de Elementos Seleccionados ---");
console.log("Input de texto:", notaInput);
console.log("Botón Agregar:", btnAgregar);
console.log("Lista UL:", listaNotas);
console.log("-------------------------------------------");

// ==========================================
// TASK 5: Persistencia con Local Storage (Arreglo en memoria)
// ==========================================
let notas = [];

// Función para guardar el arreglo actual en Local Storage
function guardarEnLocalStorage() {
    localStorage.setItem("notas", JSON.stringify(notas));
}

// Función para renderizar una sola nota en el DOM (Usada en TASK 3 y TASK 5)
function crearElementoNota(textoNota, index) {
    // Crear el elemento <li>
    const li = document.createElement('li');
    li.textContent = textoNota;

    // Crear el botón "Eliminar"
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    
    // TASK 4: Eliminar notas del DOM y del arreglo
    btnEliminar.addEventListener('click', function() {
        // Remover el elemento del arreglo usando su índice
        notas.splice(index, 1);
        
        // Actualizar Local Storage
        guardarEnLocalStorage();
        
        // Remover el <li> desde el elemento padre <ul>
        listaNotas.removeChild(li);
        
        console.log(`Nota eliminada. Notas restantes: ${notas.length}`);
        
        // Volvemos a renderizar para actualizar los índices de los botones restantes
        renderizarNotas();
    });

    // Insertar el botón dentro del <li> y el <li> dentro de la lista
    li.appendChild(btnEliminar);
    listaNotas.appendChild(li);
}

// Función para limpiar la pantalla y renderizar todo el arreglo
function renderizarNotas() {
    listaNotas.innerHTML = ""; // Limpia la lista actual en el DOM
    notas.forEach((nota, index) => {
        crearElementoNota(nota, index);
    });
}

// ==========================================
// TASK 3: Agregar notas al DOM
// ==========================================
btnAgregar.addEventListener('click', function() {
    const texto = notaInput.value.trim();

    // Validación de input vacío
    if (texto === "") {
        alert("Por favor, escribe algo antes de agregar la nota.");
        notaInput.focus();
        return;
    }

    // Agregar al arreglo en memoria
    notas.push(texto);

    // Guardar en Local Storage
    guardarEnLocalStorage();

    // Renderizar la lista actualizada
    renderizarNotas();

    console.log(`Nota agregada con éxito: "${texto}"`);

    // Limpiar input y devolver el foco
    notaInput.value = "";
    notaInput.focus();
});

// Permitir presionar "Enter" para agregar la nota de forma más fluida
notaInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        btnAgregar.click();
    }
});

// ==========================================
// TASK 5 (Continuación): Carga inicial de datos
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const notasGuardadas = localStorage.getItem("notas");
    
    if (notasGuardadas) {
        notas = JSON.parse(notasGuardadas);
        renderizarNotas();
        console.log(`Se cargaron ${notas.length} notas desde el Local Storage.`);
    } else {
        console.log("No se encontraron notas previas en el Local Storage.");
    }
});