let ul = document.querySelector("#lista");
let input = document.querySelector("#input"); 
let boton = document.querySelector("#boton"); 
let pRealizadas = document.querySelector("#realizadas");
let pTotal = document.querySelector("#total");


let tareas = [
    { id: 101, nombre: "Repasar guía", completada: false },
    { id: 102, nombre: "Hacer 3 ejercicios javascript", completada: false }, 
    { id: 103, nombre: "Hacer resumen", completada: false },
];


function renderizarTareas() {
    const tareasCompletadas = tareas.filter(tarea => tarea.completada).length; 
    
    let templateHTML = ""; 

    for (const tarea of tareas) {
        const claseCompletada = tarea.completada ? "tarea-completada" : "";
        const estaChequeado = tarea.completada ? "checked" : "";

        templateHTML += `
            <div>
                <li class="${claseCompletada}"> 
                    ${tarea.nombre}
                    <button onclick="borrarTarea(${tarea.id})">Borrar</button>
                    <input type="checkbox" ${estaChequeado} onclick="completarTarea(${tarea.id})">
                </li>
            </div>`;
    }

    ul.innerHTML = templateHTML; 

    pRealizadas.textContent = `Tareas realizadas: ${tareasCompletadas}`;
    pTotal.textContent = `Total tareas: ${tareas.length}`;
}

renderizarTareas();


boton.addEventListener("click", () => {
    if (input.value.trim() === "") return;
      
    let nuevaTarea = {
      id: Date.now(), 
      nombre: input.value,
      completada: false, 
    };
    
    tareas.unshift(nuevaTarea);
 
    renderizarTareas();
    input.value = ""; 
});


function completarTarea(idAMarcar) {
    let indiceTarea = tareas.findIndex((tarea) => {
        return tarea.id === idAMarcar;
    });

    if (indiceTarea !== -1) {
        tareas[indiceTarea].completada = !tareas[indiceTarea].completada; 
    }
    
    renderizarTareas();
}


function borrarTarea(idAEliminar) {
    let indiceTarea = tareas.findIndex((tarea) => {
        return tarea.id == idAEliminar;
    });

    if (indiceTarea !== -1) {
        tareas.splice(indiceTarea, 1);
    }
    
    renderizarTareas();
}