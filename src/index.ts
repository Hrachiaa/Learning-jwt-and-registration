import express from 'express';
import mongoose from 'mongoose';
import authRouter from './authRouter';
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.use('/auth', authRouter);

const start = async () => {
    try {
        await mongoose.connect(
            'mongodb+srv://qwerty:qwerty12345@cluster0.1z8ew1f.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
        );
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
    } catch (error) {
        console.log(error);
    }
};

start();
