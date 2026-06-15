import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { fetchCart,updateCartItem,removeFromCart } from '../utils/api'

function Cart(){
    const [cart, setCart] = useState({items: [] })
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()
    const navigate = useNavigate() 

    useEffect(() => {
        if(!user){
            navigate('/login')
            return
        }
        loadCart()
    },[])

    const loadCart = async () => {
       
        try{
            const data = await fetchCart(user.token)

            if(data && data.items){
                setCart(data);
            } else {
                setCart({items:[]})
            }
            setLoading(false)
        } catch(error){
            setCart({items:[]})
            setLoading(false)
        }
    }

    const handleQuantityChange = async (productId, newQuantity) => {
        if(newQuantity<1) return
        try{
            const data = await updateCartItem(user.token,productId,newQuantity)
            if (data && data.items) {
              setCart(data);
            }
        } catch(error){
            alert('Failed to update quantity')
        }
    }

    const handleRemove = async (productId) => {
      try {
        const data = await removeFromCart(user.token, productId);
        if (data && data.items) {
          setCart(data);
        } else {
          setCart({ items: [] });
        }
      } catch (error) {
        alert("Failed to remove item");
      }
    }

    const totalPrice = cart.items?.reduce(
        (total,item) => total + item.price * item.quantity, 0
    )

    if(loading){
        return (
          <div className="flex justify-center items-center min-h-screen">
            <p className="text-xl text-gray-500">Loading cart... ⏳</p>
          </div>
        );
    }

     return (
       <div className="bg-gray-100 min-h-screen py-10">
         <div className="max-w-4xl mx-auto px-4">
           <h1 className="text-3xl font-bold text-gray-700 mb-8">
             Your Cart 🛒
           </h1>

           {/* Empty Cart */}
           {cart.items?.length === 0 ? (
             <div className="bg-white rounded-2xl shadow p-10 text-center">
               <p className="text-gray-500 text-xl mb-4">
                 Your cart is empty! 😢
               </p>
               <button
                 onClick={() => navigate("/")}
                 className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700"
               >
                 Continue Shopping
               </button>
             </div>
           ) : (
             <>
               {/* Cart Items */}
               <div className="space-y-4 mb-6">
                 {cart.items.map((item) => (
                   <div
                     key={item.product}
                     className="bg-white rounded-2xl shadow p-4 flex items-center gap-4"
                   >
                     {/* Product Image */}
                     <img
                       src={item.image}
                       alt={item.name}
                       className="w-20 h-20 object-cover rounded-xl"
                     />

                     {/* Product Info */}
                     <div className="flex-1">
                       <h3 className="font-semibold text-gray-800">
                         {item.name}
                       </h3>
                       <p className="text-blue-600 font-bold">₹{item.price}</p>
                     </div>

                     {/* Quantity Controls */}
                     <div className="flex items-center gap-2">
                       <button
                         onClick={() =>
                           handleQuantityChange(item.product, item.quantity - 1)
                         }
                         className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full font-bold hover:bg-gray-300"
                       >
                         -
                       </button>
                       <span className="font-semibold w-6 text-center">
                         {item.quantity}
                       </span>
                       <button
                         onClick={() =>
                           handleQuantityChange(item.product, item.quantity + 1)
                         }
                         className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full font-bold hover:bg-gray-300"
                       >
                         +
                       </button>
                     </div>

                     {/* Item Total */}
                     <p className="font-bold text-gray-700 w-20 text-right">
                       ₹{item.price * item.quantity}
                     </p>

                     {/* Remove Button */}
                     <button
                       onClick={() => handleRemove(item.product)}
                       className="text-red-500 hover:text-red-700 font-bold text-xl"
                     >
                       ✕
                     </button>
                   </div>
                 ))}
               </div>

               {/* Total & Checkout */}
               <div className="bg-white rounded-2xl shadow p-6">
                 <div className="flex justify-between items-center mb-4">
                   <span className="text-xl font-semibold text-gray-700">
                     Total:
                   </span>
                   <span className="text-2xl font-bold text-blue-600">
                     ₹{totalPrice}
                   </span>
                 </div>
                 <button
                   onClick={() => navigate("/checkout")}
                   className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors"
                 >
                   Proceed to Checkout 🚀
                 </button>
               </div>
             </>
           )}
         </div>
       </div>
     );
}

export default Cart