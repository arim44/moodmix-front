// 믹스보드 게시판 타입

export interface Post {
    id: number;
    title: string;
    imageUrl: string | null;
    author: string;
    createdAt: string;
}

// 상세 타입
export interface PostDetail {
    id: number;
    title: string;
    content: string;
    imageUrl: string | null;

    author: {
        id: number;
        nickname: string;
    };

    createdAt: string;
    updatedAt: string;
}