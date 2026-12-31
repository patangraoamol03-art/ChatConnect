
import React, { useState } from 'react';

function ConversationList({ conversations, selectedChat, onSelectChat }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = conversations.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="conversation-panel">
      <div className="conversation-header">
        <div>
          <h2>Messages</h2>
          <p>Your recent conversations</p>
        </div>

        <button className="new-chat-button" title="New chat">+</button>
      </div>

      <div className="search-box">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="conversation-list">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((chat) => (
            <div
              key={chat.id}
              className={`conversation-item ${
                selectedChat.id === chat.id ? 'selected' : ''
              }`}
              onClick={() => onSelectChat(chat)}
            >
              <div className="conversation-avatar">
                {chat.name.charAt(0)}
                <span className={`status-dot ${chat.online ? 'online' : ''}`}></span>
              </div>

              <div className="conversation-details">
                <div className="conversation-top">
                  <h4>{chat.name}</h4>
                  <span>{chat.time}</span>
                </div>

                <div className="conversation-bottom">
                  <p>{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="unread-count">{chat.unread}</span>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-conversations">No conversations found.</p>
        )}
      </div>
    </section>
  );
}

export default ConversationList;
