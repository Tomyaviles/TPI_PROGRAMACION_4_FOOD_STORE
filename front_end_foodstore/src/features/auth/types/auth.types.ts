export type UserRole = 'user' | 'admin'

export interface UserPublic {
    id: number;
    username: string
    full_name: string
    email:string;
    role: UserRole;
    disbaled: boolean;
    created_at: string
}


export interface LoginCredentials {
    username: string;
    password: string
}


export interface RegisterPayload {
    username: string;
    full_name: string;
    email: string;
    password: string
}

