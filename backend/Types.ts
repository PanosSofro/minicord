export interface ServerType {
    id: number,
    name: string,
    owner_id: number,
    created: string
}

export interface User {
    id: number,
    username: string,
    password: string,
    avatar_url: string,
    created: string
}

export interface Account {
    username: string,
    password: string,
    id: number,
    avatar_url: string
}

