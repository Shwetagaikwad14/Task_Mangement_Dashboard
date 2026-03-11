function TaskCard({ task, deleteTask, setEditTask }) {

  return (
    <div className="task-card">

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Status: {task.status}</p>

      <p>Due: {task.dueDate}</p>

      <button onClick={()=>setEditTask(task)}>
        Edit
      </button>

      <button onClick={()=>deleteTask(task.id)}>
        Delete
      </button>

    </div>
  );
}

export default TaskCard;