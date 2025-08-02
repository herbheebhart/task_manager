
import { useState, useEffect} from 'react';
import { Check, Trash2 ,Undo} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";



interface Tasks {
  id: number;
  text: string;
  completed: boolean;
}

function Task() {
  const [tasks, setTasks] = useState<Tasks[]>([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    const newTask: Tasks = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    setInput('');
  };

  // const toggleTask = (id: number) => {
  //   setTasks(tasks.map(task =>
  //     task.id === id ? { ...task, completed: !task.completed } : task
  //   ));
  // };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  const completeTask = (id: number) => {
  setTasks(tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  ));
};
// Load saved tasks when the app starts
useEffect(() => {
  const savedTasks = localStorage.getItem("taskList");
  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }
}, []);
// Save tasks to localStorage whenever they change
useEffect(() => {
  localStorage.setItem("taskList", JSON.stringify(tasks));
}, [tasks]);




  return (
<div className="flex flex-col items-center justify-center min-h-screen bg-purple-700 p-4">
  <div className="w-full max-w-md flex flex-col items-center gap-6 p-4 bg-black rounded-lg shadow-lg">
    <h2 className="text-3xl font-semibold text-white">To-do List</h2>
    <p className="text-xl text-white uppercase">Get things done</p>

    {/* Input Section */}
    <div className="w-full flex flex-col sm:flex-row items-center gap-4 p-4 bg-white rounded-lg shadow-md">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        type="text"
        placeholder="Enter task"
        className="flex-1 outline-none text-black text-lg border-0 w-full sm:w-auto"
      />
      <button
        onClick={addTask}
        className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full sm:w-auto"
      >
        Add Task
      </button>
    </div>

    {/* Task List */}
    {tasks.length === 0 ? (
      <p className="text-gray-400 text-xl">No tasks yet</p>
    ) : (
       <ul className="w-full">
        <AnimatePresence>
        {tasks.map((task) => (
          <motion.li
            key={task.id}
            initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
           exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}

            className="w-full flex items-center justify-between bg-purple-700 text-white px-4 py-3 rounded-lg shadow-sm mb-2"
          >
            <span
              className={`text-lg cursor-pointer hover:underline ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
              // onClick={() => toggleTask(task.id)}
            >
              {task.text}
            </span>
            <div className="flex gap-2">
               <motion.button
               whileTap={{ scale: 0.9 }}
               onClick={() => completeTask(task.id)}
               className={`px-3 py-1 text-sm rounded ${
               task.completed
               ? "bg-gray-400 text-white hover:bg-gray-500"
               : "bg-green-500 text-white hover:bg-green-600"
               }`}
             >
              {task.completed ?   <Undo className="w-4 h-4" /> :  <Check className="w-4 h-4" />}
            </motion.button>

            <button
              onClick={() => deleteTask(task.id)}
              className="bg-white text-purple-600 px-3 py-1 text-sm rounded hover:bg-red-600 hover:text-white"
            >
               <Trash2 className="w-4 h-4" />
            </button>
            </div>
           
          </motion.li>
        ))}
        </AnimatePresence>
      </ul>
  
    )}
  </div>
</div>
  );
}

export default Task;
