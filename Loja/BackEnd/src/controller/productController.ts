import productModels from "../models/productModels";
import {Request, Response} from 'express'


const getAllProduct= async (req:Request, res:Response) => {
    const listProdct = await productModels.getAllProduct()
    return res.status(200).json(listProdct)
}

const getByIdProduct= async (req:Request, res:Response) => {
    const id = Number(req.params)
    const product = await productModels.getByIdProduct(id)
    return res.status(200).json(product)
}

const createNewProduct= async (req:Request, res:Response) => {
    const newproduct = await productModels.createNewProduct(req.body)
    return res.status(200).json(newproduct)
}

const editProduct= async (req:Request, res:Response) => {
    const id = Number(req.params)
    const ediP = await productModels.editProduct(id, req.body)
    return ediP
}

const editPartialProduct= async (req:Request, res:Response) => {
    const id = Number(req.params)
    const productEdit = await productModels.editPartialProduct(id, req.body)
    return res.status(200).json(productEdit)
}

const removeProduct= async (req:Request, res:Response) => {
    const remv = await productModels.removeProduct(Number(req.body))
    return res.status(200).json(removeProduct)
}

export default {
    getAllProduct,
    getByIdProduct,
    createNewProduct,
    editProduct,
    editPartialProduct,
    removeProduct
}
