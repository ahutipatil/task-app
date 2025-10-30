import React, { useState, useContext } from "react";
import { TaskContext } from "../contexts/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import FolderForm from "../components/FolderForm";

const Home = () => {
  const { folders } = useContext(TaskContext);
  const [activeTab, setActiveTab] = useState("folders"); 

  return (
    <div className="container">
      <h1>Task Flow</h1>

      <div className="tab-buttons">
        <button
          className={activeTab === "folders" ? "active" : ""}
          onClick={() => setActiveTab("folders")}
        >
          Folders
        </button>
        <button
          className={activeTab === "tasks" ? "active" : ""}
          onClick={() => setActiveTab("tasks")}
        >
          Tasks
        </button>
      </div>

      
      {activeTab === "folders" && (
        <div className="tab-content fade">
          <h2>Folders</h2>
          <FolderForm />
          {folders && folders.length > 0 ? (
            <ul className="folder-list">
              {folders.map((folder) => (
                <li key={folder.id} className="folder-item">
                  <strong>{folder.name}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "#ccc" }}>No folders yet. Create one!</p>
          )}
        </div>
      )}

      
      {activeTab === "tasks" && (
        <div className="tab-content fade">
          <h2>Tasks</h2>
          
          <TaskForm />
          <TaskList />
        </div>
      )}
    </div>
  );
};

export default Home;
