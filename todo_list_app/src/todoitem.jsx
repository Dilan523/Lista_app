export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, actualizarTarea }) {
    return (
        <div className="flex justify-between items-center gap-5 p-3 bg-white shadow-sm rounded">
            <span className={tarea.completed ? 'line-through text-gray-400' : 'text-black'}>
                {tarea.text}
            </span>

            <div className="flex gap-2 items-center">
                <input
                    className="form-checkbox h-5 w-5 text-blue-600"
                    type="checkbox"
                    checked={tarea.completed}
                    onChange={() => toggleCompleted(tarea.id)}
                    
                />
                <button
                    onClick={() => actualizarTarea(tarea.id)}
                    className="bg-green-400 text-white px-3 py-1 rounded hover:bg-green-500 transition"
                >
                    ✏️
                </button>
                <button
                    onClick={() => eliminarTarea(tarea.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                    ❌ 
                </button>
            </div>
        </div>
    );
}
