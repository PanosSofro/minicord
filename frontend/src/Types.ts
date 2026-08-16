export interface Account {
    username: string,
    password: string
}

export interface MessageData {
  id: string,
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

export interface MembersResponse {
    members: { user_id: number }[];
}

export interface GetUsersRes {
  users: User[];
}