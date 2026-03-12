
import React, { useState } from 'react';

function ListDetailPage({ list, onAddItem, onEditItem, onDeleteItem, onBack }) {
  const [newItemText, setNewItemText] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [showBulkInput, setShowBulkInput] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [editingItemText, setEditingItemText] = useState('');

  const handleAdd = () => {
    if (!newItemText.trim()) return;
    onAddItem(newItemText.trim());
    setNewItemText('');
  };

  const handleBulkAdd = () => {
    if (!bulkText.trim()) return;
    const items = bulkText.split('\n').filter(item => item.trim());
    items.forEach((item, index) => {
      setTimeout(() => {
        onAddItem(item.trim());
      }, index * 10);
    });
    setBulkText('');
    setShowBulkInput(false);
  };

  const startEdit = (item) => {
    setEditingItemId(item.id);
    setEditingItemText(item.text);
  };

  const saveEdit = () => {
    if (!editingItemText.trim()) return;
    onEditItem(editingItemId, editingItemText.trim());
    setEditingItemId(null);
    setEditingItemText('');
  };

  return (
    <div className="list-detail-page">
      <button className="back-button" onClick={onBack}>
        ← Back
      </button>

      <h1 className="page-title">{list.name}</h1>
      <p className="page-subtitle">{list.items.length} items</p>

      <div className="add-section">
        <div className="input-group">
          <input
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Add new item..."
            className="input"
          />
          <button onClick={handleAdd} className="button">Add</button>
        </div>
        <button
          className="bulk-button"
          onClick={() => setShowBulkInput(!showBulkInput)}
        >
          {showBulkInput ? 'Cancel Bulk' : 'Bulk Add'}
        </button>
      </div>

      {showBulkInput && (
        <div className="bulk-section">
          <textarea
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder="One item per line..."
            className="bulk-textarea"
            rows="6"
          />
          <button onClick={handleBulkAdd} className="button">
            Add All
          </button>
        </div>
      )}

      <div className="items-list">
        {list.items.map(item => (
          <div key={item.id} className="item-row">
            {editingItemId === item.id ? (
              <div className="edit-group">
                <input
                  type="text"
                  value={editingItemText}
                  onChange={(e) => setEditingItemText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                  className="input"
                  autoFocus
                />
                <button onClick={saveEdit} className="small-button">Save</button>
                <button onClick={() => setEditingItemId(null)} className="small-button">
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="item-content">
                  <span className="item-text">{item.text}</span>
                  <span className="item-stats">
                    ✓{item.doneCount} ✗{item.skipCount}
                  </span>
                </div>
                <div className="item-actions">
                  <button onClick={() => startEdit(item)} className="small-button">
                    Edit
                  </button>
                  <button onClick={() => onDeleteItem(item.id)} className="small-button delete">
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}

        {list.items.length === 0 && (
          <p className="empty-hint">No items yet, add one!</p>
        )}
      </div>
    </div>
  );
}

export default ListDetailPage;