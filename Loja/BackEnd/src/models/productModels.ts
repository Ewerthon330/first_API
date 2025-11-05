import { connectionModel } from "./connectionModels";
import {IProduct} from "../interfaces/interfaces"
import { RowDataPacket } from "mysql2";

interface ProductId extends RowDataPacket{
    id?: number;
}
const getAllProduct= async () => {
    const [listProdct] = await connectionModel.execute('SELECT * FROM produto')
    return listProdct
}

const getByIdProduct= async (id:number) => {
    const [product] = await connectionModel.execute(`SELECT * FROM produto where id=${id}`)
    return product
}

const createNewProduct = async (body:IProduct) => {
    const {name,description,createAt,price,stock,updateAt} = body
    const query = 'INSERT INTO produto(name,description,createAt,price,stock,updateAt) values(?,?,?,?,?,?)'
    const [newproduct] = await connectionModel.execute<ProductId[]>(query, [name,description,createAt ?? new Date,price,stock,updateAt ?? new Date])
    const lastId = newproduct[0]?.id
}

const editProduct= async (id:number, body:IProduct) => {
    const {name,description,createAt,price,stock,updateAt} = body
    const query = 'UPDATE produto set name=?, description=?, price=?, stock=?, updateAt=? where id = ?'
    const [ediP] = await connectionModel.execute(query, [name,description,createAt,price,stock,updateAt, id])
    return ediP
}

const editPartialProduct= async (id:number, updates: Partial<IProduct>) => {
    delete updates.createAt
    if(!updates.updateAt){
        updates.updateAt = new Date
    }

    const fields = Object.keys(updates)
    const values = Object.values(updates)
    const setlause = fields.map(field => `${field} = ?`).join(',')
    const query = 'UPDATE produto set ${setlause}, updateAt = NOW() where id =?'
    const [result] = await connectionModel.execute(query,[...values, id])
    return result
}

const removeProduct= async (id:number) => {
    const [remv] = await connectionModel.execute(`DELETE FROM prduto where id=${id}`)
    return remv
}

export default {
    getAllProduct,
    getByIdProduct,
    createNewProduct,
    editProduct,
    editPartialProduct,
    removeProduct
    
}