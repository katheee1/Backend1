export const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (token !== "123ABC"){
        return res.status(403).json({ message: "NO AUTORIZADO" });
    }
    next();
};

// UN MIDDLEWARE ES UN FILTRO ANTES DE LLEGAR AL ENDPOINT

/*
GET http://localhost:3000/api/products



POST http://localhost:3000/api/products

body{
    "name": "Coca-Cola",
    "price": 10
}

- Header
    - Api auth
    authorization: 123ABC <-

*/