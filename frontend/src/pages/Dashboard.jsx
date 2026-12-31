
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ConversationList from '../components/ConversationList';
import ChatWindow from '../components/ChatWindow';
import './Dashboard.css';

const initialConversations = [
  {
    id: 1,
    name: 'Rahul Sharma',
    online: true,
    time: '10:42 AM',
    lastMessage: 'See you tomorrow!',
    unread: 2,
    messages: [
      { id: 1, text: 'Hey Amol, how are you?', time: '10:30 AM', sent: false },
      { id: 2, text: 'I am good! What about you?', time: '10:32 AM', sent: true },
      { id: 3, text: 'Doing great. Are you working on the project?', time: '10:35 AM', sent: false },
      { id: 4, text: 'Yes, currently building the chat dashboard.', time: '10:38 AM', sent: true },
      { id: 5, text: 'See you tomorrow!', time: '10:42 AM', sent: false }
    ]
  },
  {
    id: 2,
    name: 'Priya Patel',
    online: true,
    time: '09:15 AM',
    lastMessage: 'Thanks for sharing the notes.',
    unread: 0,
    messages: [
      { id: 1, text: 'Did you get the DBMS notes?', time: '09:10 AM', sent: false },
      { id: 2, text: 'Yes, I have shared them.', time: '09:12 AM', sent: true },
      { id: 3, text: 'Thanks for sharing the notes.', time: '09:15 AM', sent: false }
    ]
  },
  {
    id: 3,
    name: 'Amit Kumar',
    online: false,
    time: 'Yesterday',
    lastMessage: 'Let me know when you are free.',
    unread: 0,
    messages: [
      { id: 1, text: 'Are you free this evening?', time: 'Yesterday', sent: false },
      { id: 2, text: 'Let me know when you are free.', time: 'Yesterday', sent: false }
    ]
  },
  {
    id: 4,
    name: 'Sneha Joshi',
    online: true,
    time: 'Yesterday',
    lastMessage: 'That sounds good!',
    unread: 0,
    messages: [
      { id: 1, text: 'We should discuss the project.', time: 'Yesterday', sent: false },
      { id: 2, text: 'Sure, that sounds good!', time: 'Yesterday', sent: true }
    ]
  }
];

function Dashboard() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedChat, setSelectedChat] = useState(initialConversations[0]);

  const handleSendMessage = (text) => {
    const newMessage = {
      id: Date.now(),
      text: text,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      }),
      sent: true
    };

    setConversations((previousConversations) =>
      previousConversations.map((chat) =>
        chat.id === selectedChat.id
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: text,
              time: newMessage.time
            }
          : chat
      )
    );

    setSelectedChat((previousChat) => ({
      ...previousChat,
      messages: [...previousChat.messages, newMessage],
      lastMessage: text,
      time: newMessage.time
    }));
  };

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);

    setConversations((previousConversations) =>
      previousConversations.map((item) =>
        item.id === chat.id ? { ...item, unread: 0 } : item
      )
    );
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <ConversationList
        conversations={conversations}
        selectedChat={selectedChat}
        onSelectChat={handleSelectChat}
      />

      <ChatWindow
        chat={selectedChat}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default Dashboard;
