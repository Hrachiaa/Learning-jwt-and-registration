import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import User from './models/User';
import Role from './models/Role';
import config from './config';

const generateAccessToken = (id: any, roles: string[]): string => {
    const payload = {
        id,
        roles,
    };
    return jwt.sign(payload, config.secret, { expiresIn: '24h' });
};

class AuthController {
    static async registration(req: Request, res: Response) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    message: 'Логин не может быть пустым',
                    errors,
                });
            }
            const { username, password } = req.body;
            const condidate = await User.findOne({ username });
            if (condidate) {
                return res.status(400).json({
                    message: 'Пользователь с таким именем уже существует',
                });
            }
            const hashPassword = bcrypt.hashSync(password, 7);
            const userRole = await Role.findOne({ value: 'USER' });
            const user = new User({
                username,
                password: hashPassword,
                roles: [userRole?.value],
            });
            await user.save();
            res.json(user);
        } catch (error) {
            console.log(error);
            res.status(400).json({ message: 'Registration error' });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { username, password } = req.body;
            const user = await User.findOne({ username });
            if (!user) {
                return res
                    .status(400)
                    .json({ message: `Пользователь ${username} не найден` });
            }
            const validPassword = bcrypt.compareSync(password, user.password);
            if (!validPassword) {
                return res.status(400).json({ message: `Неверный пароль` });
            }
            const token = generateAccessToken(user._id, user.roles);
            return res.json({ token });
        } catch (error) {
            console.log(error);
            res.status(400).json({ message: 'Login error' });
        }
    }

    static async users(req: Request, res: Response) {
        try {
            const users = await User.find();
            res.json(users);
        } catch (error) {
            console.log(error);
        }
    }
}

export default AuthController;
