
import React, { useState } from 'react';

function ManagePage({ lists, onAddList, onDeleteList, onEditList }) {
  const [newListName, setNewListName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = () => {
    if (!newListName.trim()) return;
    onAddList(newListName.trim());
    setNewListName('');
    setShowAddForm(false);
  };

  return (
    <div className="manage-page">
      <h1 className="page-title">⚙️ Manage Lists</h1>

      <div className="lists-section">
        <h3 className="section-title">My Lists</h3>
        
        {Object.values(lists).map(list => (
          <div key={list.id} className="manage-list-item">
            <div className="list-info" onClick={() => onEditList(list.id)}>
              <span className="list-emoji">{list.emoji || '📝'}</span>
              <span className="list-name">{list.name}</span>
              <span className="list-count">({list.items.length} items)</span>
              <span className="list-arrow">›</span>
            </div>
            <button
              className="delete-button"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteList(list.id);
              }}
            >
              Delete
            </button>
          </div>
        ))}

        {Object.keys(lists).length === 0 && (
          <p className="empty-hint">No lists yet, create one!</p>
        )}
      </div>

      {showAddForm ? (
        <div className="add-form">
          <input
            type="text"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="List name..."
            className="input"
            autoFocus
          />
          <div className="form-buttons">
            <button onClick={handleAdd} className="button">Create</button>
            <button onClick={() => setShowAddForm(false)} className="button-secondary">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button className="add-list-button" onClick={() => setShowAddForm(true)}>
          + New List
        </button>
      )}
    </div>
  );
}

export default ManagePage;