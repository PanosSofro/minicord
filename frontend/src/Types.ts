export interface Account {
    username: string,
    password: string
}

export interface ChatMessage {
  username: string;
  message: string;
  time: string;
  serverId: number;
}

export interface ChatProps {
  selectedServerId: number | null;
}

export interface User {
    created: null,
    id: number,
    username: string,
    password: string,
}

export interface ServersProps {
    selectedServerId: number | null;
    setSelectedServerId: (serverId: number | null) => void;
    setServerMembers: (members: User[]) => void;
    setCurrentUsername: (username: string) => void;
}