import { useState, useEffect } from 'react';
import { socket } from '../socket';
import type { User, ServersProps, MembersResponse, GetUsersRes } from '../Types';
import type { ServerType } from '../../../backend/Types.ts';
import { BACKEND_URL } from '../config.ts';

export default function Servers({
  selectedServerId,
  setSelectedServerId,
  setServerMembers,
  setCurrentUsername,
}: ServersProps) {
  const [servers, setServers] = useState<ServerType[]>([]);
  const [showCreateServerModal, setShowCreateServerModal] = useState<boolean>(false);
  const [newServerName, setNewServerName] = useState<string>('');
  const [joinServerName, setJoinServerName] = useState<string>('');

  function getCurrentAccount() {
    return JSON.parse(sessionStorage.getItem('currentaccount') || 'null') as User | null;
  }

  async function fetchMembers(serverId: number) {
    const res = await fetch(`${BACKEND_URL}/server-members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serverId }),
    });

    const response: MembersResponse = await res.json();

    const memberIds = response.members.map((member: { user_id: number }) => member.user_id);

    const getUsersRes = await fetch(`${BACKEND_URL}/get-members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ members: memberIds }),
    });

    const getUsersResponse: GetUsersRes = await getUsersRes.json();

    setServerMembers(getUsersResponse.users);
  }

  async function fetchServers() {
    const currAcc = getCurrentAccount();
    if (!currAcc?.id) return;

    const res = await fetch(`${BACKEND_URL}/dashboard/${currAcc.id}`);
    const response = await res.json();
    setServers(response);
  }

  useEffect(() => {
    fetchServers();
    setCurrentUsername(getCurrentAccount()?.username!);
  }, []);

  async function leaveServer(serverId: number) {
    const currAcc = getCurrentAccount();
    if (!currAcc) return;

    await fetch(`${BACKEND_URL}/leave-server`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serverId, userId: currAcc.id }),
    });
    if (selectedServerId === serverId) {
      setSelectedServerId(null);
    }
    fetchServers();
  }

  async function joinServerByName() {
    const currAcc = getCurrentAccount();
    if (!currAcc?.id || !joinServerName.trim()) return;

    await fetch(`${BACKEND_URL}/join-server-by-name`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serverName: joinServerName.trim(),
        userId: currAcc.id,
      }),
    });

    setJoinServerName('');
    await fetchServers();
  }

  async function createServer() {
    const currAcc = getCurrentAccount();
    if (!currAcc?.id || !newServerName.trim()) return;

    await fetch(`${BACKEND_URL}/create-server`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newServerName.trim(),
        owner_id: currAcc.id,
      }),
    });

    setNewServerName('');
    setShowCreateServerModal(false);
    fetchServers();
  }

  function JoinServer(serverId: number) {
    setSelectedServerId(serverId);
    socket.emit('joinServer', { serverId });
    fetchMembers(serverId);
  }

  return (
    <div>
      <div className="panel-header">
        <div>
          <p className="panel-summary">Select or create a server to start chatting.</p>
        </div>
        <button
          type="button"
          className="primary small"
          onClick={() => setShowCreateServerModal(true)}
        >
          Create
        </button>
      </div>

      {showCreateServerModal && (
        <div>
          <div>
            <h2>Create new server</h2>
            <input
              type="text"
              value={newServerName}
              onChange={(e) => setNewServerName(e.target.value)}
              placeholder="Server name"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  createServer();
                }
              }}
            />
            <button
              type="button"
              className="primary"
              onClick={createServer}
              disabled={!newServerName.trim()}
            >
              Create
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setShowCreateServerModal(false);
                setNewServerName('');
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="panel-block server-jump-block">
        <div className="panel-subheader">
          <div>
            <h2>Join server</h2>
            <p className="panel-summary">Quickly join an existing server by name.</p>
          </div>
        </div>
        <div className="server-action-row">
          <input
            type="text"
            value={joinServerName}
            onChange={(e) => setJoinServerName(e.target.value)}
            placeholder="Enter server name"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                joinServerByName();
              }
            }}
          />
          <button
            type="button"
            className="primary"
            onClick={joinServerByName}
            disabled={!joinServerName.trim()}
          >
            Join
          </button>
        </div>
      </div>

      <div className="panel-selected-wrap">
        <p className="panel-summary panel-selected">
          Selected server: {servers.find((s) => s.id === selectedServerId)?.name ?? 'none'}
        </p>
      </div>
      <h1>Servers</h1>
      <ul className="server-list">
        {servers.map((server) => {
          const isActive = server.id === selectedServerId;
          return (
            <li key={server.id} className={`server-item ${isActive ? 'active-server' : ''}`}>
              <div className="server-item-left">
                <div className="server-title-row">
                  <button
                    type="button"
                    className="secondary server-title-button"
                    onClick={() => JoinServer(server.id)}
                  >
                    {server.name}
                  </button>
                  <span className="server-badge">#{server.id}</span>
                </div>
                <p className="server-subtext">Tap to join this server</p>
              </div>
              <button type="button" className="danger small" onClick={() => leaveServer(server.id)}>
                Leave
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
