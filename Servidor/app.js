const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const routerApi = require('./src/routes/index.routes');

dotenv.config();
const port= 5001
const baseUrl = `http://localhost:${port}`
const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res)=>{
    res.send("Backend Servidor de prueba")
});

routerApi(app);

app.listen(port, ()=>{
    console.log(`Servidor escuchando: ${port}`)
})
