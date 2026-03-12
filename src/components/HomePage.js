
import React from 'react';
import CategoryCard from './CategoryCard';
import { builtInLists } from '../data/builtInLists';

function HomePage({ lists, onPickList, onPickRandom, onAddList }) {
  const handleAddBuiltInList = (builtInList) => {
    const items = builtInList.items.map(text => ({
      id: Date.now().toString() + Math.random(),
      text,
      doneCount: 0,
      skipCount: 0
    }));
    onAddList(builtInList.name, items, builtInList.emoji);
  };

  const userLists = Object.values(lists);

  return (
    <div className="home-page">
      <h1 className="app-title">🎯 Bore Buster</h1>
      <p className="app-subtitle">What do you want to do?</p>

      <div className="cards-grid">
        {userLists.map(list => (
          <CategoryCard
            key={list.id}
            emoji={list.emoji || '📝'}
            name={list.name}
            count={list.items.length}
            onClick={() => onPickList(list.id)}
          />
        ))}
        
        {userLists.length > 0 && (
          <CategoryCard
            emoji="🎲"
            name="Random"
            count="All"
            onClick={onPickRandom}
          />
        )}
      </div>

      {userLists.length === 0 && (
        <div className="empty-state">
          <p className="empty-text">No lists yet</p>
          <p className="empty-hint">Start with suggestions below or go to "Manage"</p>
        </div>
      )}

      <div className="suggestions-section">
        <h3 className="section-title">💡 Try these</h3>
        <div className="suggestions-grid">
          {builtInLists.map(builtIn => {
            const alreadyAdded = userLists.some(list => list.name === builtIn.name);
            return (
              <button
                key={builtIn.id}
                className={`suggestion-card ${alreadyAdded ? 'added' : ''}`}
                onClick={() => !alreadyAdded && handleAddBuiltInList(builtIn)}
                disabled={alreadyAdded}
              >
                <span className="suggestion-emoji">{builtIn.emoji}</span>
                <span className="suggestion-name">{builtIn.name}</span>
                <span className="suggestion-count">{builtIn.items.length} items</span>
                {alreadyAdded ? (
                  <span className="suggestion-badge">Added</span>
                ) : (
                  <span className="suggestion-add">+</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HomePage;