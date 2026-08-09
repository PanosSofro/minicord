import { useState, useEffect } from 'react';
import { socket } from '../socket';
import type { ChatMessage, ChatProps, User } from '../Types';

export default function Chat({ selectedServerId }: ChatProps) {
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  function getCurrentAccount() {
    return JSON.parse(sessionStorage.getItem('currentaccount') || 'null') as User | null;
  }

  useEffect(() => {
    setMessages([]);

    const handleMessage = (data: ChatMessage) => {
      if (data.serverId === selectedServerId) {
        setMessages((oldMessages) => [...oldMessages, data]);
      }
    };

    socket.on('message', handleMessage);

    return () => {
      socket.off('message', handleMessage);
    };
  }, [selectedServerId]);

  function sendMessage() {
    if (!selectedServerId) return;

    const timeSent = new Date().toLocaleTimeString();
    const user = getCurrentAccount()!;

    socket.emit('message', {
      username: user.username,
      message,
      time: timeSent,
      serverId: selectedServerId,
    });

    setMessage('');
  }

  function inviteToGame(username: string) {
    const currUser = getCurrentAccount()!;

    if (currUser.username === username) {
      alert("You cannot invite yourself to a game.");
      return;
    }

    socket.emit('inviteToGame', {
      from: currUser.username,
      to: username,
    });
  }

  return (
    <div className="chat-inner">
      <div className="chat-header">
        <h1>Channel</h1>
      </div>

      <div className="chat-section">
        <ul className="chat-messages">
          {messages.map((msg, index) => (
            <li key={index} className="chat-message">
              <div className="chat-meta">
                <strong>{msg.username}</strong>
                <span>{msg.time}</span>
                <button
                  onClick={() => {
                    inviteToGame(msg.username);
                  }}
                >
                  Invite to Game
                </button>
              </div>
              <p>{msg.message}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="chat-input-row">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              sendMessage();
            }
          }}
          placeholder="Message #general"
        />
        <button type="button" className="primary small" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}
