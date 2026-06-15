import React from 'react'
import {useNavigate} from 'react-router-dom'
import {useAuth} from '../context/AuthContext'
import {addToCart} from '../utils/api'

function ProductCard({ name, price, image, category, productId }) {

  const { user } = useAuth()
  const navigate = useNavigate()

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    console.log("User token in ProductCard:", user.token);

    try {
      await addToCart(user.token, {
        productId,
        name,
        price,
        image,
      });
      alert(`${name} added to cart! 🛒`);
    } catch (error) {
      alert("Something went Wrong");
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow:hidden">
      
      <img src={image} alt={name} className="w-full h-48 object-cover" />

      <div className="p-4">
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
          {category}
        </span>

        <h2 className="text-lg font-semibold mt-2">{name}</h2>

        <p className="text-blue-600 font-bold text-xl mt-1">₹{price}</p>

        <button 
        onClick={handleAddToCart}
        className="mt-4 w-full bg-blue-600 text-white rounded-xl py-2 hover:bg-blue-700 transition-colors duration-200 ">Add to Cart  🛒</button>
      </div>
    </div>
  );
}

export default ProductCard