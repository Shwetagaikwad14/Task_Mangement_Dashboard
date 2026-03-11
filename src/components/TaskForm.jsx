import { useState, useEffect } from "react";

function TaskForm({ addTask, updateTask, editTask }) {

  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [status,setStatus] = useState("Pending");
  const [dueDate,setDueDate] = useState("");

  useEffect(()=>{
    if(editTask){
      setTitle(editTask.title);
      setDescription(editTask.description);
      setStatus(editTask.status);
      setDueDate(editTask.dueDate);
    }
  },[editTask]);

  const handleSubmit = (e)=>{
    e.preventDefault();

    const task = {
      id: editTask ? editTask.id : Date.now(),
      title,
      description,
      status,
      dueDate
    };

    if(editTask){
      updateTask(task);
    }else{
      addTask(task);
    }

    setTitle("");
    setDescription("");
    setStatus("Pending");
    setDueDate("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <select
        value={status}
        onChange={(e)=>setStatus(e.target.value)}
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e)=>setDueDate(e.target.value)}
      />

      <button type="submit">
        {editTask ? "Update Task" : "Add Task"}
      </button>

    </form>
  );
}

export default TaskForm;