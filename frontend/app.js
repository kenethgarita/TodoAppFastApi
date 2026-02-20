const API = "http://localhost:8000"

const form = document.querySelector("#form-tarea")
const input = document.querySelector("#input-tarea")
const lista = document.querySelector("#lista-tareas")

const crearElementoTarea = (tarea) => {
  const li = document.createElement("li")
  li.className = "flex items-center justify-between bg-gray-800 border border-gray-700 px-4 py-3 rounded-lg"
  li.dataset.id = tarea.id

  li.innerHTML = `
    <span class="${tarea.completada ? "line-through text-gray-600" : "text-gray-100"}">
      ${tarea.titulo}
    </span>
    <div class="flex gap-2">
      <button class="btn-completar px-3 py-1 text-sm rounded-lg transition-colors ${tarea.completada ? "bg-gray-700 text-gray-400 hover:bg-gray-600" : "bg-indigo-600 text-white hover:bg-indigo-700"}">
        ${tarea.completada ? "Deshacer" : "Completar"}
      </button>
      <button class="btn-eliminar px-3 py-1 text-sm bg-gray-700 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors">
        Eliminar
      </button>
    </div>
  `
  return li
}


const cargarTareas = async () => {
    try{
        const response = await fetch(`${API}/tareas`)
        const tareas = await response.json()

        lista.innerHTML = ""
        tareas.forEach(tarea => {
            lista.appendChild(crearElementoTarea(tarea))
        });
    }catch (error){
        console.error("Error al cargar tareas: ", error)
    }
}


form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const titulo = input.value.trim()
    if (!titulo) return

    try{
        const response = await fetch(`${API}/tareas`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({titulo})
        })
        const tarea = await response.json()
        lista.appendChild(crearElementoTarea(tarea))
        input.value = ""
    } catch (error){
        console.log("Error al crear tarea: ", error)
    }
})

lista.addEventListener("click", async (e) => {
    const li = e.target.closest("li")
    if (!li) return
    const id = li.dataset.id
    
    if (e.target.matches(".btn-completar")) {
        try{
            const response = await fetch(`${API}/tareas/${id}/completar`, {
                method: "PATCH"
            })
            const tarea = await response.json()
            li.replaceWith(crearElementoTarea(tarea))
        } catch (error){
            console.log("Error al completar tarea: ", error)
        }
    }
    if (e.target.matches(".btn-eliminar")){
        try{
            await fetch(`${API}/tareas/${id}`, {
                method: "DELETE"
            })
            li.remove()
        } catch (error){
            console.error("Error al eliminar tarea", error)
        }
    }
})








cargarTareas()