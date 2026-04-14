import express from 'express';
import productsRouter from './routes/product.routes.js';

// swagger 
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const app = express();

// PERMITE RECIBIR JSON Y FORMULARIOS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ RUTA RAÍZ (HOME)
app.get("/", (req, res) => {
    res.send(`
        <h1>API DevMarket 🚀</h1>
        <p>Bienvenido a la API de productos</p>
        <p>Ver documentación en <a href="/docs">/docs</a></p>
    `);
});

// RUTAS PRINCIPALES
app.use('/api/products', productsRouter);

// SWAGGER CONFIG
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API DevMarket',
            version: '1.0.0',
            description: 'Documentación de la API de productos'
        }    
    },     
    apis: ["./src/routes/*.js"]   
};

const swaggerSpec = swaggerJsdoc(options);
app.get("/admin-panel", (req, res) => {
    res.send(`
        <h1>Panel de Administración 🔐</h1>
        <p>Bienvenido administrador</p>
        <ul>
            <li><a href="/api/products">Ver productos</a></li>
            <li><a href="/docs">Ver documentación</a></li>
        </ul>
    `);
});

// ENDPOINT PARA DOCUMENTACION
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// 🔐 LOGIN OCULTO (NO PUBLICAR EN HOME)
app.get("/admin-secret-2026", (req, res) => {
    res.send(`
        <h2>Login Privado</h2>
        <form method="POST" action="/admin-secret-2026">
            <input type="text" name="name" placeholder="Nombre" required /><br/><br/>
            <input type="password" name="password" placeholder="Password" required /><br/><br/>
            <input type="text" name="token" placeholder="Token" required /><br/><br/>
            <button type="submit">Ingresar</button>
        </form>
    `);
});

// PROCESAR LOGIN
app.post("/admin-secret-2026", (req, res) => {
    const { name, password, token } = req.body;

    if (name === "admin" && password === "1234" && token === "abc123") {
        res.redirect("/admin-panel"); // 🔥 aquí redirige
    } else {
        res.send("❌ Acceso denegado");
    }
});

export default app;