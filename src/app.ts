import express from 'express';
import ocpiRouter from "@ocpi-wle-mock/routes/ocpi";
import ocpi221Router from "@ocpi-wle-mock/routes/ocpi-2.2.1";
import {errorHandler} from "@ocpi-wle-mock/middleware/error-handler";
import logger from 'morgan';
import path from "path";

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/ocpi', ocpiRouter);
app.use('/ocpi/2.2.1', ocpi221Router);

app.use(errorHandler);

export default app;