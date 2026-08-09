import { useState, useEffect } from 'react';
import { socket } from '../socket';
import type { ChatMessage, ChatProps, User } from '../Types';
import Match3 from './Match3';

export default function Chat({ selectedServerId }: ChatProps) {
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showMatch3, setShowMatch3] = useState<boolean>(false)

  function getCurrentAccount() {
    return JSON.parse(sessionStorage.getItem('currentaccount') || 'null') as User | null;
  }

  useEffect(() => {
    setMessages([]);

    function handleMessage (data: ChatMessage) {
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
      setShowMatch: true,
      enemySocketID: socket.id
    });
  }

   function handleGame(data: any) {
    if (data.to === getCurrentAccount()?.username) {
      console.log(`${data.from} has invited you to a game.`);
      const accept = window.confirm(`${data.from} has invited you to a game. Do you want to accept?`);
      if (accept) {
        window.close();
        setShowMatch3(data.setShowMatch);
        socket.emit('startGame', {
          from: data.from,
          to: data.to,
          X: 'X',
          O: 'O'
        })
      }
    }
  }

  useEffect(() => {
    socket.on('inviteToGame', handleGame);

    return () => {
      socket.off('inviteToGame', handleGame);
    }
  });

  return (
    <>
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
    {showMatch3 && (
      <div className="match3-modal">
        <div className="match3-content">
          <Match3 />
        </div>
      </div>
    )}
  </>
  );
}
