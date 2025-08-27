import { useState } from "react";
import TodoItem from "./todoitem";

export default function App() {

  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  // Agregar tarea
  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([...tareas, { id: Date.now(), text: input.trim(), completed: false }]);
    }
    setInput("");
  };

  // Marcar como completada o no
  const toggleCompleted = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea
      )
    );
  };

  // Eliminar tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  // Actualizar tarea
  const actualizarTarea = (id) => {
    const nuevaTarea = prompt("Escribe el nueva tarea:");
    if (nuevaTarea && nuevaTarea.trim()) {
      setTareas(
        tareas.map((tarea) =>
          tarea.id === id ? { ...tarea, text: nuevaTarea.trim() } : tarea
        )
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold text-center">Todo List App</h1>

      {/* Input y botón agregar */}
      <div className="flex items-baseline gap-2 mb-4">
        <input
          value={input}
          type="text"
          placeholder="Agregar nueva tarea"
          className="flex-1 p1 border border-gray-300 p-2 rounded"
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 mt-5 rounded"
          onClick={agregarTarea}
        >
          Agregar
        </button>
      </div>

      {/* Lista de tareas */}
      <div className="space-y-3">
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleCompleted={toggleCompleted}
            eliminarTarea={eliminarTarea}
            actualizarTarea={actualizarTarea}
          />
        ))}
      </div>
    </div>
  );
}
