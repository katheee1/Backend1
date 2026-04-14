# ASINCRONOS
- Node no se queda esperando respuestas... sigue trabajando 

console.log("Inicio")

setTimeout(()=> {
    console.log("respuesta del servidor");
}, 2000);

console.log("fin");
 
- Inicio
- Fin
- Respuesta del servidor

## NO BLOQUEANTE
- Node puede atender muchas peticiones al mismo tiempo
- Ideal para conectar con APIs + React

# NPM
- express -> esto descarga codigo base listo para usar

# ESTRUCTURA  IMPORTANTE DE UN PROYECTO CON NODE
- node_modules
- package.json
- servidor.js

# npm i VS npm install

# npm run dev -> fronted
# node server.js 

node --watch server.js -> todos los cambios que haga se levanten automaticamente 

# Auto-Reload
- node--watch server.js

# ESTRUCTURA
- Una API separa responsibilidades

-src
   - server.js
   - app.js
   -Routes/
        -product.routes.js
    -Controllers/
        -product.controller.js
    -middlewares/
        auth.middleware.js
    -data
        -products.js
    -package.json


