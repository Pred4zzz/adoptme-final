import express from 'express';
import mongoose from 'mongoose';
import adoptionRouter from './routes/adoption.router.js';
import usersRouter from './routes/users.router.js';

import swaggerUiExpress from 'swagger-ui-express';
import YAML from 'yamljs';

const app = express();

app.use(express.json());

// Swagger
const swaggerDocument = YAML.load('./src/docs/users.yaml');
app.use('/api/docs', swaggerUiExpress.serve, swaggerUiExpress.setup(swaggerDocument));

// Rutas
app.use('/api/adoptions', adoptionRouter);
app.use('/api/users', usersRouter);

// Mongo SOLO si no es test
if (process.env.NODE_ENV !== 'test') {
    mongoose.connect('mongodb://localhost:27017/adoptme')
        .then(() => console.log('DB conectada'))
        .catch(err => console.log(err));
}

const PORT = 8080;

if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => console.log(`Server en ${PORT}`));
}

export default app;