import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";

import { authRouter } from "./router/authRouter.ts";

const app: Express = express();
app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

const apiRouter = express.Router();
apiRouter.use('/auth/local', authRouter);

app.use('/api', apiRouter)

app.listen(1337, () => {
    console.log(`------ QU'EST-QU'IL Y A ?! ------`)
});