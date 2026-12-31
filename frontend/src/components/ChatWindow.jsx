
import React, { useState } from 'react';

function ChatWindow({ chat, onSendMessage }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (message.trim() === '') {
      return;
    }

    onSendMessage(message);
    setMessage('');
  };

  return (
    <section className="chat-window">
      <div className="chat-header">
        <div className="chat-user">
          <div className="conversation-avatar">
            {chat.name.charAt(0)}
            <span className={`status-dot ${chat.online ? 'online' : ''}`}></span>
          </div>

          <div>
            <h3>{chat.name}</h3>
            <p>{chat.online ? 'Online' : 'Offline'}</p>
          </div>
        </div>

        <button className="chat-menu-button">•••</button>
      </div>

      <div className="chat-messages">
        <div className="chat-date">Today</div>

        {chat.messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-row ${msg.sent ? 'my-message' : 'their-message'}`}
          >
            <div className="chat-bubble">
              <p>{msg.text}</p>
              <span>{msg.time}</span>
            </div>
          </div>
        ))}
      </div>

      <form className="message-input-area" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit" className="send-button">
          Send <span>➤</span>
        </button>
      </form>
    </section>
  );
}

export default ChatWindow;
