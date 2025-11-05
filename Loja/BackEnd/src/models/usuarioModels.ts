import { connectionModel } from "./connectionModels";
import { IUser } from "../interfaces/interfaces";
import { hashPassword } from "../services/passwordServices";

const getUserAll = async () => {
    const [listUsuario] = await connectionModel.execute('SELECT * FROM usuario')
    return listUsuario
}

const getByUserId = async (id: number) => {
    const [user] = await connectionModel.execute(`SELECT * FROM usuario where id=${id}`)
    return user
}
export const findByEmail = async (email: string): Promise<IUser | null> => {
    const query = 'SELECT * FROM usuario WHERE email = ?';
    const [rows] = await connectionModel.execute<IUser[]>(query, [email]);
    return rows[0] || null; 
};

const createNewUser = async (body: IUser) => {
    const { name, email, password, role, createAt } = body
    const hashP = await hashPassword(password)
    console.log(hashP)
    const query = 'INSERT INTO usuario(name,email,password, role, createdAt) values(?,?,?,?,?)'
    const [newUser] = await connectionModel.execute(query, [name, email, hashP, role, createAt ?? new Date()])
    return newUser
}

const editUserPartial = async (id: number, updates: Partial<IUser>) => {

    if (!updates.createAt) {
        updates.createAt = new Date()
    }
    const fields = Object.keys(updates);
    const values = Object.values(updates);
    const setclause = fields.map(field => `${field} = ?`).join(', ')
    const query = `UPDATE usuario set ${setclause}, updatedAt = NOW() where id= ?`
    const [result] = await connectionModel.execute(query, [...values, id])
    return result
}
const removeUser = async (id: number) => {
    const [user] = await connectionModel.execute(`DELETE FROM usuario where id= ${id}`)
    return user
}

export default {
    getUserAll,
    getByUserId,
    findByEmail,
    createNewUser,
    editUserPartial,
    removeUser
}