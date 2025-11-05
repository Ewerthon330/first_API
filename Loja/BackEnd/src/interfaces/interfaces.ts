import { RowDataPacket } from "mysql2";

export interface IProduct{
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    createAt: Date;
    updateAt: Date;
}

export interface IUser extends RowDataPacket {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    createAt: Date;
}

export  interface IJwtPayload  {
    id: number;
    nome: string;
    role: string;
}