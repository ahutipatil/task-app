import React, { useState, useContext } from "react";
import { TaskContext } from "../../src/contexts/TaskContext"; 

const TaskItem = ({ task }) => {
  const { deleteTask, toggleComplete, editTask } = useContext(TaskContext);
  

  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleUpdate = () => {
    
    if (!newTitle.trim()) {
      alert("Title cannot be empty");
      return;
    }

   
    editTask(task.id, newTitle.trim(), newDescription.trim());

   
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="edit-input"
            placeholder="Title"
          />
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="edit-input"
            placeholder="Description"
          />
          <div className="task-actions">
           
            <button type="button" onClick={handleUpdate} className="save-btn">
              Save
            </button>
            <button
              type="button"
              onClick={() => {
                
                setNewTitle(task.title);
                setNewDescription(task.description);
                setIsEditing(false);
              }}
              className="edit-btn"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="task-info">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
          </div>

          <div className="task-actions">
            <button
              type="button"
              onClick={() => toggleComplete(task.id)}
              className="complete-btn"
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="edit-btn"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskItem;
