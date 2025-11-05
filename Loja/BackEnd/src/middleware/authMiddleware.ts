import jwtServices from "../services/jwtServices";
import type { Request, Response, NextFunction } from 'express'

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'Token não fornecido' })
  try {

    const token = authHeader.split(' ')[1] || '';
    const decodedPayload = jwtServices.verify(token)
    console.log("token ", decodedPayload)
    req.user = decodedPayload
    next()

  } catch {
    return res.status(403).json({ message: 'Token inválido ou expirado' });
  }
}

export const authorize = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Permissão Negada' });
    }
    next();
  }
}
