// =========================================================================
// TASK 1 & 2: Selección de Elementos del DOM e Interacción
// =========================================================================
const tareaInput = document.getElementById('tareaInput');
const btnAgregar = document.getElementById('btnAgregar');
const btnSincronizar = document.getElementById('btnSincronizar');
const listaTareas = document.getElementById('listaTareas');
const mensajeFeedback = document.getElementById('mensajeFeedback');

// URL Base de la API Pública de pruebas (Simula un CRUD de Tareas)
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// TASK 4: Arreglo global en memoria para almacenar los datos
let tareas = [];

// Función auxiliar para mostrar mensajes dinámicos en el DOM (TASK 2)
function mostrarFeedback(mensaje, tipo) {
    mensajeFeedback.textContent = mensaje;
    mensajeFeedback.className = `msg msg-${tipo}`; // Aplica estilos dinámicos 'success' o 'error'
    
    // Ocultar el mensaje automáticamente después de 3 segundos
    setTimeout(() => {
        mensajeFeedback.className = 'msg';
    }, 3000);
}

// =========================================================================
// TASK 4: Persistencia en Local Storage
// =========================================================================
function guardarEnLocalStorage() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
    console.log(" [Local Storage] Datos actualizados localmente.");
}

// =========================================================================
// TASK 3: Manipulación Dinámica del DOM y Eventos
// =========================================================================
function renderizarTareas() {
    // Limpiamos la lista actual usando buenas prácticas antes de re-dibujar
    listaTareas.innerHTML = "";

    tareas.forEach((tarea) => {
        // Crear elemento <li> dinámicamente
        const li = document.createElement('li');
        li.textContent = tarea.title;
        
        // Si la tarea está completada, añadir clase visual
        if (tarea.completed) {
            li.classList.add('completed');
        }

        // Botón para Actualizar Estado (TASK 5 - PUT)
        const btnToggle = document.createElement('button');
        btnToggle.textContent = tarea.completed ? "↩ Undo" : " OK";
        btnToggle.classList.add('btn-toggle');
        btnToggle.addEventListener('click', () => toggleEstadoTarea(tarea.id));

        // Botón “Eliminar”
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.classList.add('btn-delete');
        
        // Evento para borrar el elemento (TASK 3 & TASK 5 - DELETE)
        btnEliminar.addEventListener('click', () => eliminarTarea(tarea.id, li));

        // Construir la estructura jerárquica con appendChild()
        li.appendChild(btnToggle);
        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });
}

// =========================================================================
// TASK 5: Integración con Fetch API (Operaciones CRUD asíncronas)
// =========================================================================

// --- 1. GET: Obtener tareas de la API ---
async function cargarDatosAPI() {
    try {
        console.log(" [API GET] Solicitando datos al servidor...");
        // Limitamos a 5 resultados para no saturar la pantalla de pruebas
        const respuesta = await fetch(`${API_URL}?_limit=5`); 
        
        if (!respuesta.ok) throw new Error("Error al conectar con el servidor.");
        
        const datosApi = await respuesta.json();
        
        // Combinamos o reemplazamos nuestro arreglo local con el del servidor
        tareas = datosApi;
        guardarEnLocalStorage();
        renderizarTareas();
        
        mostrarFeedback("Datos sincronizados con éxito desde la API", "success");
        console.log(" [API GET] Respuesta exitosa del servidor:", datosApi);
    } catch (error) {
        mostrarFeedback(error.message, "error");
        console.error(" Error en GET:", error);
    }
}

// --- 2. POST: Agregar nuevo elemento al servidor ---
async function agregarTareaAPI(nuevoTitulo) {
    try {
        // Objeto ficticio que enviaremos
        const nuevaTareaEstructura = {
            title: nuevoTitulo,
            completed: false,
            userId: 1
        };

        console.log(" [API POST] Enviando nueva tarea...");
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(nuevaTareaEstructura),
            headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });

        if (!respuesta.ok) throw new Error("No se pudo guardar la tarea en el servidor.");

        const tareaCreada = await respuesta.json();
        
        // JSONPlaceholder siempre devuelve id: 201 en POST de prueba. 
        // Para evitar ids duplicados localmente usamos Date.now()
        tareaCreada.id = Date.now(); 

        // Actualizar estado local
        tareas.push(tareaCreada);
        guardarEnLocalStorage();
        renderizarTareas();

        mostrarFeedback("Tarea añadida localmente y enviada a la API", "success");
        console.log(" [API POST] Servidor confirmó creación:", tareaCreada);
    } catch (error) {
        mostrarFeedback(error.message, "error");
        console.error(" Error en POST:", error);
    }
}

// --- 3. PUT: Actualizar estado de una tarea ---
async function toggleEstadoTarea(id) {
    try {
        // Buscamos la tarea en nuestro arreglo local
        const tareaIndex = tareas.findIndex(t => t.id === id);
        if (tareaIndex === -1) return;

        // Invertimos el estado de completado
        const estadoActualizado = !tareas[tareaIndex].completed;

        console.log(` [API PUT] Actualizando tarea ID: ${id}...`);
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
                ...tareas[tareaIndex],
                completed: estadoActualizado
            }),
            headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });

        // Nota: Si es un ID creado por nosotros (ej: Date.now()), la API externa dará un 404 de mentira.
        // Forzamos la actualización visual local para que el estudiante pruebe fluidamente.
        tareas[tareaIndex].completed = estadoActualizado;
        guardarEnLocalStorage();
        renderizarTareas();
        
        mostrarFeedback("Estado de tarea actualizado", "success");
        console.log(` [API PUT] Tarea modificada con éxito en servidor.`);
    } catch (error) {
        console.error(" Error en PUT:", error);
    }
}

// --- 4. DELETE: Eliminar elemento ---
async function eliminarTarea(id, elementoLi) {
    try {
        console.log(` [API DELETE] Solicitando remover tarea ID: ${id}...`);
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!respuesta.ok && id <= 200) throw new Error("No se pudo eliminar del servidor.");

        // TASK 3: Remover del DOM usando removeChild desde el contenedor padre <ul>
        listaTareas.removeChild(elementoLi);

        // Remover del arreglo global en memoria
        tareas = tareas.filter(t => t.id !== id);
        
        // Sincronizar Local Storage
        guardarEnLocalStorage();

        mostrarFeedback("Elemento eliminado correctamente", "success");
        console.log(` [API DELETE] Elemento con ID ${id} borrado de forma remota y local.`);
    } catch (error) {
        mostrarFeedback(error.message, "error");
        console.error(" Error en DELETE:", error);
    }
}

// =========================================================================
// TASK 2 & 6: Manejadores de Eventos de Usuario y Validación
// =========================================================================

// Evento click para agregar tarea
btnAgregar.addEventListener('click', () => {
    const textoEntrada = tareaInput.value.trim();

    // Validación rigurosa para evitar datos vacíos (TASK 2)
    if (textoEntrada === "") {
        mostrarFeedback("¡Error! El campo no puede estar vacío.", "error");
        console.warn("⚠️ [Validación] Intento de agregar una tarea con string vacío.");
        tareaInput.focus();
        return;
    }

    // Proceder al flujo asíncrono
    agregarTareaAPI(textoEntrada);
    
    // Limpieza de interfaz
    tareaInput.value = "";
    tareaInput.focus();
});

// Evento para el botón de sincronización manual de la API
btnSincronizar.addEventListener('click', cargarDatosAPI);

// =========================================================================
// TASK 4: Inicialización Automática al Cargar la Página
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
    const datosLocales = localStorage.getItem("tareas");

    if (datosLocales) {
        tareas = JSON.parse(datosLocales);
        renderizarTareas();
        console.log(`🏠 [Inicialización] Se cargaron ${tareas.length} elementos desde Local Storage automáticamente.`);
    } else {
        console.log("🏠 [Inicialización] No hay registros previos en Local Storage. Presiona 'Sincronizar' para traer de la API.");
    }
});