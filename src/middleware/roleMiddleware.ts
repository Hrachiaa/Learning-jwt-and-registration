import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';

export default function (roles: any) {
    return function (req: Request, res: Response, next: NextFunction) {
        if (req.method === 'OPTIONS') {
            next();
        }

        try {
            const fulltoken: any = req.headers.authorization;
            const token: string = fulltoken.split(' ')[1];
            if (!token) {
                res.status(403).json({
                    message: 'Ошибка авторизации',
                });
            }
            const { roles: userRoles }: any = jwt.verify(token, config.secret);
            let hasRole = false;
            userRoles.forEach((role: any) => {
                if (roles.includes(role)) {
                    hasRole = true;
                }
            });
            if (!hasRole) {
                return res.status(403).json({ message: 'У вас нет доступа' });
            }
            next();
        } catch (error) {
            console.log(error);
            res.status(403).json({ message: 'Ошибка авторизации' });
        }
    };
}
