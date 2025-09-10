import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';

export default function (
    req: Request<any, any, any, any>,
    res: Response,
    next: NextFunction
) {
    if (req.method === 'OPTIONS') {
        next();
    }
    try {
        const fulltoken: any = req.headers.authorization;
        const token: string = fulltoken.split(' ')[1];
        if (!token) {
            res.status(403).json({ message: 'Пользователь не авторизован' });
        }
        const decotedData = jwt.verify(token, config.secret);
        req.user = decotedData;
        next();
    } catch (error) {
        res.status(403).json({ message: 'Пользователь не авторизован' });
    }
}
