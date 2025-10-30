import React, { useState, useContext } from "react";
import { TaskContext } from "../contexts/TaskContext";

const FolderForm = () => {
  const { addFolder } = useContext(TaskContext);
  const [folderName, setFolderName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!folderName.trim()) return;
    addFolder(folderName);
    setFolderName("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        margin: "20px auto",
        width: "100%",
        maxWidth: "500px",
      }}
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="Enter folder name..."
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
          style={{
            width: "90%",
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px",
            outline: "none",
          }}
        />
      </div>
      <div style={{ width: "90%", display: "flex", justifyContent: "center" }}>
        <button
          type="submit"
          style={{
            width: "100%", 
            padding: "10px 12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#ed2450",
            color: "#fff",
            fontSize: "15px",
            fontWeight: "500",
            cursor: "pointer",
            transition: "background-color 0.2s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#ff4b6a")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#ed2450")}
        >
          Add Folder
        </button>
      </div>
    </form>
  );
};

export default FolderForm;
