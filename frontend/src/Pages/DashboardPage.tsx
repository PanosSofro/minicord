import { useState } from 'react';
import Servers from '../components/Servers.tsx';
import Chat from '../components/Chat.tsx';
import type { User } from '../Types.ts';

function DashboardPage() {
  const [selectedServerId, setSelectedServerId] = useState<number | null>(null);
  const [serverMembers, setServerMembers] = useState<User[]>([]);
  const [currentUsername, setCurrentUsername] = useState<string>('');

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Minicord</h1>
      <div className="dashboard-page">
        <div className="servers-panel">
          <h1>{currentUsername.toLocaleUpperCase()}</h1>
          <Servers
            selectedServerId={selectedServerId}
            setSelectedServerId={setSelectedServerId}
            setServerMembers={setServerMembers}
            setCurrentUsername={setCurrentUsername}
          />
        </div>
        <div className="chat-panel">
          <Chat selectedServerId={selectedServerId} />
        </div>
        <div className="members-panel">
          <h3 className="members-header">MEMBERS — {serverMembers.length}</h3>
          <div className="members-list">
            {serverMembers.map((mem) => (
              <div key={mem.id || mem.username} className="member-card">
                <span className="member-name">{mem.username.toLocaleUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
