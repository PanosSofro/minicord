import { useState } from 'react';
import Servers from '../components/Servers';
import Chat from '../components/Chat';

function Dashboard() {
  const [selectedServerId, setSelectedServerId] = useState<number | null>(null);


  return (
    <div className="dashboard-page">
      <div className="servers-panel">
        <Servers selectedServerId={selectedServerId} setSelectedServerId={setSelectedServerId} />
      </div>
      <div className="chat-panel">
        <Chat selectedServerId={selectedServerId} />
      </div>
    </div>
  );
}

export default Dashboard;
