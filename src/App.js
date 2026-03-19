
import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import ResultPage from './components/ResultPage';
import HistoryPage from './components/HistoryPage';
import ManagePage from './components/ManagePage';
import ListDetailPage from './components/ListDetailPage';
import './styles.css';

function App() {
  const [lists, setLists] = useState({});
  const [activeTab, setActiveTab] = useState('home');
  const [currentPage, setCurrentPage] = useState('home');
  const [pickedItem, setPickedItem] = useState(null);
  const [selectedListId, setSelectedListId] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('BoredBusterData');
    if (saved) {
      const data = JSON.parse(saved);
      setLists(data.lists || {});
      setHistory(data.history || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('BoredBusterData', JSON.stringify({ lists, history }));
  }, [lists, history]);

  const addList = (name, items = [], emoji = '📝') => {
    const id = Date.now().toString() + Math.random();
    const newList = { id, name, items, emoji };
    setLists(prevLists => ({ ...prevLists, [id]: newList }));
    return id;
  };

  const deleteList = (id) => {
    if (!window.confirm('Delete this list?')) return;
    setLists(prevLists => {
      const newLists = { ...prevLists };
      delete newLists[id];
      return newLists;
    });
  };

  const addItem = (listId, text) => {
    const newItem = {
      id: Date.now().toString() + Math.random(),
      text,
      doneCount: 0,
      skipCount: 0
    };
    setLists(prevLists => ({
      ...prevLists,
      [listId]: {
        ...prevLists[listId],
        items: [...prevLists[listId].items, newItem]
      }
    }));
  };

  const editItem = (listId, itemId, newText) => {
    setLists(prevLists => ({
      ...prevLists,
      [listId]: {
        ...prevLists[listId],
        items: prevLists[listId].items.map(item =>
          item.id === itemId ? { ...item, text: newText } : item
        )
      }
    }));
  };

  const deleteItem = (listId, itemId) => {
    setLists(prevLists => ({
      ...prevLists,
      [listId]: {
        ...prevLists[listId],
        items: prevLists[listId].items.filter(item => item.id !== itemId)
      }
    }));
  };

  const pickRandomFromList = (listId) => {
    const list = lists[listId];
    if (!list || list.items.length === 0) return null;
    
    const randomItem = list.items[Math.floor(Math.random() * list.items.length)];
    setPickedItem({ ...randomItem, listId, listName: list.name });
    setCurrentPage('result');
    return randomItem;
  };

  const pickRandomFromAll = () => {
    const allItems = [];
    Object.values(lists).forEach(list => {
      list.items.forEach(item => {
        allItems.push({ ...item, listId: list.id, listName: list.name });
      });
    });
    
    if (allItems.length === 0) return null;
    
    const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
    setPickedItem(randomItem);
    setCurrentPage('result');
    return randomItem;
  };

  const updateItemCount = (listId, itemId, field) => {
    setLists(prevLists => ({
      ...prevLists,
      [listId]: {
        ...prevLists[listId],
        items: prevLists[listId].items.map(item =>
          item.id === itemId ? { ...item, [field]: item[field] + 1 } : item
        )
      }
    }));

    const record = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      action: field === 'doneCount' ? 'done' : 'skip',
      itemText: pickedItem.text,
      listName: pickedItem.listName
    };
    
    setHistory(prev => [record, ...prev].slice(0, 100));
  };

  const renderPage = () => {
    if (currentPage === 'result' && pickedItem) {
      return (
        <ResultPage
          item={pickedItem}
          onDone={() => updateItemCount(pickedItem.listId, pickedItem.id, 'doneCount')}
          onSkip={() => updateItemCount(pickedItem.listId, pickedItem.id, 'skipCount')}
          onPickAgain={() => pickRandomFromList(pickedItem.listId)}
          onBack={() => setCurrentPage('home')}
        />
      );
    }

    if (currentPage === 'listDetail' && selectedListId) {
      return (
        <ListDetailPage
          list={lists[selectedListId]}
          onAddItem={(text) => addItem(selectedListId, text)}
          onEditItem={(itemId, text) => editItem(selectedListId, itemId, text)}
          onDeleteItem={(itemId) => deleteItem(selectedListId, itemId)}
          onBack={() => setCurrentPage(activeTab)}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            lists={lists}
            onPickList={pickRandomFromList}
            onPickRandom={pickRandomFromAll}
            onAddList={addList}
          />
        );
      case 'history':
        return <HistoryPage history={history} lists={lists} />;
      case 'manage':
        return (
          <ManagePage
            lists={lists}
            onAddList={addList}
            onDeleteList={deleteList}
            onEditList={(listId) => {
              setSelectedListId(listId);
              setCurrentPage('listDetail');
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <div className="app-content">
        {renderPage()}
      </div>

      {currentPage !== 'result' && currentPage !== 'listDetail' && (
        <div className="bottom-nav">
          <button
            className={`nav-button ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('home');
              setCurrentPage('home');
            }}
          >
            <span className="nav-icon">🏠</span>
            <span className="nav-label">Home</span>
          </button>
          <button
            className={`nav-button ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('history');
              setCurrentPage('history');
            }}
          >
            <span className="nav-icon">📊</span>
            <span className="nav-label">History</span>
          </button>
          <button
            className={`nav-button ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('manage');
              setCurrentPage('manage');
            }}
          >
            <span className="nav-icon">⚙️</span>
            <span className="nav-label">Manage Lists</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default App;