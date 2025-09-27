export interface Auth {
    user: User;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}
export interface Document {
    id: number;
    title: string;
    content: string;
    owner: string;
    department: string;
    classification_level: string;
    created_at: string;
}
export interface Department {
    id: number;
    name: string;
}
