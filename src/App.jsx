import React, { useState, useEffect } from 'react';
import './App.css';

const getInitialFeedback = () => JSON.parse(localStorage.getItem('feedbackList')) || [];

function App() {
  const [rating, setRating] = useState(10);
  const [text, setText] = useState('');
  const [feedbackList, setFeedbackList] = useState(getInitialFeedback);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('feedbackList', JSON.stringify(feedbackList));
  }, [feedbackList]);

  const handleSubmit = () => {
    if (!text.trim()) return;

    const newFeedback = { id: Date.now(), rating, text };
    if (editId) {
      setFeedbackList(
        feedbackList.map((item) =>
          item.id === editId ? { ...item, rating, text } : item
        )
      );
      setEditId(null);
    } else {
      setFeedbackList([...feedbackList, newFeedback]);
    }
    setText('');
    setRating(10);
  };

  const handleEdit = (item) => {
    setText(item.text);
    setRating(item.rating);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    setFeedbackList(feedbackList.filter((item) => item.id !== id));
  };

  const averageRating = feedbackList.length
    ? (
        feedbackList.reduce((sum, f) => sum + parseInt(f.rating), 0) /
        feedbackList.length
      ).toFixed(1)
    : 0;

  return (
    <div className="container">
      <h2>How would you rate your service with us?</h2>
      <div className="rating-options">
        {[...Array(10)].map((_, i) => (
          <button
            key={i + 1}
            className={rating === i + 1 ? 'selected' : ''}
            onClick={() => setRating(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <textarea
        placeholder="Write a review"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      <button className="submit-btn" onClick={handleSubmit}>
        {editId ? 'Update' : 'Send'}
      </button>

      <div className="avg">Average Rating: <strong>{averageRating}</strong></div>

      <ul className="feedback-list">
        {feedbackList.map((item) => (
          <li key={item.id}>
            <span>⭐ {item.rating}</span>
            <p>{item.text}</p>
            <div>
              <button onClick={() => handleEdit(item)}>Edit</button>
              <button onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
