import React, { createContext, useState, useEffect } from "react";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [folders, setFolders] = useState([]);

  
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const storedFolders = JSON.parse(localStorage.getItem("folders")) || [];
    setTasks(storedTasks);
    setFolders(storedFolders);
  }, []);

  
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } else {
      localStorage.removeItem("tasks");
    }
  }, [tasks]);

  
  useEffect(() => {
    if (folders.length > 0) {
      localStorage.setItem("folders", JSON.stringify(folders));
    } else {
      localStorage.removeItem("folders");
    }
  }, [folders]);

  
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "tasks") {
        const updatedTasks = JSON.parse(event.newValue) || [];
        setTasks(updatedTasks);
      }
      if (event.key === "folders") {
        const updatedFolders = JSON.parse(event.newValue) || [];
        setFolders(updatedFolders);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Add Task
  const addTask = (title, description) => {
    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  // Toggle Task Completion
  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Edit Task
  const editTask = (id, updatedTitle, updatedDescription) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, title: updatedTitle, description: updatedDescription }
          : task
      )
    );
  };

  // Folder 
  const addFolder = (name) => {
    if (!name.trim()) return;
    const newFolder = { id: Date.now(), name, tasks: [] };
    setFolders((prev) => [...prev, newFolder]);
  };

  const addTaskToFolder = (folderId, title, description) => {
    setFolders((prevFolders) =>
      prevFolders.map((folder) =>
        folder.id === folderId
          ? {
              ...folder,
              tasks: [
                ...folder.tasks,
                { id: Date.now(), title, description, completed: false },
              ],
            }
          : folder
      )
    );
  };

  // Edit 
const editFolder = (id, newName) => {
  setFolders((prev) =>
    prev.map((folder) => (folder.id === id ? { ...folder, name: newName } : folder))
  );
};

// Delete
const deleteFolder = (id) => {
  setFolders((prev) => prev.filter((folder) => folder.id !== id));
};


  return (
    <TaskContext.Provider
      value={{
        tasks,
        folders,
        addTask,
        toggleComplete,
        deleteTask,
        editTask,
        addFolder,
        addTaskToFolder,
        editFolder,
       deleteFolder,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
