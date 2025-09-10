import express from 'express';
import { check } from 'express-validator';
import AuthController from './authController';
import authMiddleware from './middleware/authMiddleware';
import roleMiddleware from './middleware/roleMiddleware';

const router = express.Router();

router.post(
    '/registration',
    [
        check('username', 'Имя пользователя не может быть пустым').notEmpty(),
        check(
            'password',
            'Пароль не может быть меньше 4 и больше 10 символов'
        ).isLength({ min: 4, max: 10 }),
    ],
    AuthController.registration
);
router.post('/login', AuthController.login);
router.get('/users', roleMiddleware(['USER']), AuthController.users);

export default router;
