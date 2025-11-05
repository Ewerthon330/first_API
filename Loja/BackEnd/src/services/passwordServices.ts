import bcrypt from 'bcrypt'
import { config } from 'dotenv'
config()

const salt_Round = process.env.SALTROUNDS
export const hashPassword = async (password:string)=>{
    return await bcrypt.hash(password, Number(salt_Round))
}

export const comparePassword = async (password:string, hash:string) => {
    return await bcrypt.compare(password,hash)
}