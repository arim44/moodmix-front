// auth 타입

export interface LoginForm{
    email : string;
    password : string;
}

export interface LoginResponse {
    access_token: string;
}