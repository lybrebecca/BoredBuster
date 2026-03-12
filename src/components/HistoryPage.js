
import React from 'react';

function HistoryPage({ history, lists }) {
  const doneRecords = history.filter(r => r.action === 'done');
  const skipRecords = history.filter(r => r.action === 'skip');

  const allItems = [];
  Object.values(lists).forEach(list => {
    list.items.forEach(item => {
      allItems.push({ ...item, listName: list.name });
    });
  });

  const topCompleted = allItems
    .filter(item => item.doneCount > 0)
    .sort((a, b) => b.doneCount - a.doneCount)
    .slice(0, 5);

  const topSkipped = allItems
    .filter(item => item.skipCount > 0)
    .sort((a, b) => b.skipCount - a.skipCount)
    .slice(0, 5);

  const getStreak = () => {
    if (history.length === 0) return 0;
    
    let streak = 0;
    const today = new Date().toDateString();
    
    for (let i = 0; i < history.length; i++) {
      const recordDate = new Date(history[i].timestamp).toDateString();
      if (history[i].action === 'done') {
        if (recordDate === today || streak > 0) {
          streak++;
        } else {
          break;
        }
      }
    }
    return streak;
  };

  const thisWeekDone = doneRecords.filter(r => {
    const recordDate = new Date(r.timestamp);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return recordDate >= weekAgo;
  }).length;

  return (
    <div className="history-page">
      <h1 className="page-title">📊 My History</h1>

      <div className="stats-card">
        <h3 className="stats-title">🏆 This Week</h3>
        <div className="big-stat">{thisWeekDone} times</div>
        <div className="streak">{getStreak()} day streak 🔥</div>
      </div>

      {topCompleted.length > 0 && (
        <div className="stats-card">
          <h3 className="stats-title">💪 Most Completed</h3>
          <ul className="stats-list">
            {topCompleted.map((item, idx) => (
              <li key={idx} className="stats-item">
                <span className="item-name">{item.text}</span>
                <span className="item-count">{item.doneCount} times</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {topSkipped.length > 0 && (
        <div className="stats-card">
          <h3 className="stats-title">🤔 Most Skipped</h3>
          <ul className="stats-list">
            {topSkipped.map((item, idx) => (
              <li key={idx} className="stats-item">
                <span className="item-name">{item.text}</span>
                <span className="item-count">{item.skipCount} times</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {history.length === 0 && (
        <div className="empty-state">
          <p className="empty-text">No history yet</p>
          <p className="empty-hint">Go pick a task from Home!</p>
        </div>
      )}
    </div>
  );
}

export default HistoryPage;