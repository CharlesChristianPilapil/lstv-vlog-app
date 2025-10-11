interface Author {
    id: number;
    username: string;
    email: string;
    avatar: string | null;
}

export interface IVlog {
    id: number;
    title: string;
    description: string;
    thumbnail: string | null;
    content: string;
    createdAt: string;
    updatedAt: string;
    author: Author;
}
