import express ,{ Request, Response } from 'express';

const app = express();

app.get('/', (req: Request, res: Response) => {
    console.log(req);
    res.send('Hello World!');
});

app.post('/', (req: Request, res: Response) => {
    console.log("--post");
    res.send('Hello World!');
});
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});