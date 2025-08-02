// import { useState } from "react";



// interface Task {
//   id: number;
//   text: string;
//   completed: boolean;
// }

// function App() {
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [input, setInput] = useState("");

//   const addTask = () => {
//     if (!input.trim()) return;

//     const newTask: Task = {
//       id: Date.now(),
//       text: input,
//       completed: false,
//     };

//     setTasks([newTask, ...tasks]);
//     setInput("");
//   };

//   const toggleTask = (id: number) => {
//     setTasks(tasks.map(task =>
//       task.id === id ? { ...task, completed: !task.completed } : task
//     ));
//   };

//   const deleteTask = (id: number) => {
//     setTasks(tasks.filter(task => task.id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
//         <h1 className="text-2xl font-bold mb-4 text-center">Simple Task Manager</h1>

//         <div className="flex mb-4 gap-2">
//           <input
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Enter a task"
//             className="flex-1 border p-2 rounded"
//           />
//           <button
//             onClick={addTask}
//             className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
//           >
//             Add
//           </button>
//         </div>

//         {tasks.length === 0 ? (
//           <p className="text-center text-gray-400">No tasks yet</p>
//         ) : (
//           <ul>
//             {tasks.map(task => (
//               <li
//                 key={task.id}
//                 className="flex justify-between items-center border-b py-2"
//               >
//                 <span
//                   className={`cursor-pointer ${
//                     task.completed ? "line-through text-gray-400" : ""
//                   }`}
//                   onClick={() => toggleTask(task.id)}
//                 >
//                   {task.text}
//                 </span>
//                 <button
//                   onClick={() => deleteTask(task.id)}
//                   className="text-red-500 hover:text-red-700"
//                 >
//                   Delete
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

import Task from './Components/Task';
function App() {
  return (
    <div>
      <Task />
    </div>
  )
}

export default App;


