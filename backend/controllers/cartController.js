import Cart from '../models/Cart.js'

//Get Cart
export const getCart = async (req,res) => {
    try{
        const cart = await Cart.findOne({user: req.user._id})
        if(!cart){
            return res.json({items:[]})
        }
        res.json(cart)
    } catch (error){
        res.status(500).json({message:error.message})
    }
}

//Add item to cart
export const addToCart = async (req,res) => {
    try {

         console.log("req.body:", req.body);
         console.log("req.user:", req.user);

        const { productId, name, image, price } = req.body
        let cart = await Cart.findOne({ user: req.user._id });


        if (!productId || !name || !price) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        if (!cart) {
           cart = new Cart({ user: req.user._id,items: [] });
        }

        const existingItem = cart.items.find(
            item => item.product.toString() === productId 
        )

        if(existingItem) {
            existingItem.quantity += 1
        } else {
            cart.items.push({product:productId,name,image,price,quantity:1})
        }

        await cart.save()
        res.json(cart)

    } catch (error) {
      console.log('Cart error:', error.message)
      res.status(500).json({ message: error.message });
    }
}

//Update quantity
export const updateCartItem = async (req,res) => {
    try {
        const {quantity} = req.body
        const {productId} = req.params

        const cart = await Cart.findOne({user:req.user._id})
        if(!cart) 
            return res.status(404).json({message:'Cart not found'})

        const item = cart.items.find(
            item => item.product.toString() === productId
        )
        if(!item) 
            return res.status(404).json({message:'Item not found'})

        item.quantity = quantity
        await cart.save()
        res.json(cart)

    } catch(error){
        res.status(500).json({ message: error.message });
    }
}

//Remove Item
export const removeFromCart = async (req,res) => {
    try {
        const {productId} = req.params 

        const cart = await Cart.findOne({user:req.user._id})
        if(!cart)
            return res.status(404).json({message: 'Cart not found'})

        cart.items = cart.item.filter(
            item => item.product.toString() !== productId
        )

        await cart.save()
        res.json(cart)
        
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
}