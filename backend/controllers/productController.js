import Product from '../models/Product.js'

//CRUD Operations

//Read Products
export const getProducts = async (req,res) => {
    try {
        const products = await Product.find({})
        res.json(products)
    } catch (error){
        res.status(500).json({message:error.message})
    }
}

//Read Single Products
export const getProductById = async (req,res) => {
    try{
        const product = await Product.findById(req.params.id)
        if(!product){
            res.status(404).json({message:'Product not found'})
        }
        res.json(product)
    } catch (error){
         res.status(500).json({ message: error.message });
    }
}

//Create a Product
export const createProduct = async (req,res) => {
    try{
        const { name, price, image, category, description, stock } = req.body
        const product = await Product.create({
          name,
          price,
          image,
          category,
          description,
          stock,
        });
        res.status(201).json(product)
    } catch (error){
        res.status(500).json({ message: error.message });
    }
}

//Update Product
export const updateProduct = async (req,res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!product){
            res.status(404).json({ message: "Product not found" });
        }
        res.json(product)
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
}

//Delete Product
export const deleteProduct = async (req,res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id)
        if (!product) {
          res.status(404).json({ message: "Product not found" });
        }
        res.json({message:'Product Deleted Successfully'});
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
}