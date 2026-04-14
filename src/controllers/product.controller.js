//IMPORT
import products from "../data/products.js";


// OBTENER TODOS LOS PRODUCTOS
export const getProducts = (req, res) => {
    res.json(products);
}


//OBTENER PRODUCTO POR ID
export const getProductById = (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Producto no encontrado" });
    }

    //DEFINIR EL FORMADO DE LA ENTREGA
    res.json(product);
};

//CREAR PRODUCTO
export const createProduct = (req, res) => {
    //ESTRUCTURA
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price,
    };

    products.push(newProduct);
    res.status(201).json(newProduct);

};



