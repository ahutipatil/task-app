import React, { useState } from "react";

const FolderList = ({ folders, addFolder, editFolder, deleteFolder, selectFolder }) => {
  const [folderName, setFolderName] = useState("");
  const [editingFolderId, setEditingFolderId] = useState(null);
  const [editedName, setEditedName] = useState("");

  const handleAdd = () => {
    if (!folderName.trim()) return;
    addFolder(folderName);
    setFolderName("");
  };

  const handleEdit = (folderId, name) => {
    setEditingFolderId(folderId);
    setEditedName(name);
  };

  const handleSaveEdit = (folderId) => {
    if (!editedName.trim()) return;
    editFolder(folderId, editedName);
    setEditingFolderId(null);
  };

  return (
    <div className="folder-section">
      <h3>📁 Folders</h3>

      <div className="folder-input">
        <input
          type="text"
          placeholder="New folder name..."
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Scrollable Folder List */}
      <div className="folder-list" style={{ maxHeight: "250px", overflowY: "auto" }}>
        {folders.length === 0 ? (
          <p style={{ color: "#aaa", textAlign: "center" }}>No folders yet.</p>
        ) : (
          folders.map((folder) => (
            <div key={folder.id} className="folder-item">
              {editingFolderId === folder.id ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                  />
                  <button onClick={() => handleSaveEdit(folder.id)}>Save</button>
                  <button onClick={() => setEditingFolderId(null)}>Cancel</button>
                </div>
              ) : (
                <div className="folder-display">
                  <span onClick={() => selectFolder(folder.id)}>{folder.name}</span>
                  <div className="folder-actions">
                    <button onClick={() => handleEdit(folder.id, folder.name)}>✏️</button>
                    <button onClick={() => deleteFolder(folder.id)}>🗑️</button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FolderList;
