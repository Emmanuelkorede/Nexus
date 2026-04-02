import { Navbar } from "../components/Navbar";
import { useAppProvider } from "./AppPrrovider";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

export default function WishList() {

    const { wishlist ,addToCart , remFromWish}  = useAppProvider() ;
    const navigate = useNavigate() ; 

    const handleMoveToCart = (item , e) =>  {
        addToCart(item.id, e)  
        navigate('/cart')

        toast.success('moved to cart! 🛒') ;
    }
    return (
        <>
             <Navbar />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {wishlist.map((item) => (
            <div 
              key={item.id} 
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden border border-transparent hover:border-green-100"
            >
              
              <Link to={`/products/${item.id}`} className="flex flex-col flex-1">
                <div className="h-40 md:h-52 w-full p-4 flex items-center justify-center bg-gray-50/50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-3 md:p-5 flex flex-col flex-1">
                  <h3 className="text-gray-800 font-bold text-sm md:text-base line-clamp-2 mb-2 group-hover:text-green-600 transition-colors">
                    {item.name}
                  </h3>
                  
                  <div className="mt-auto">
                    <div className="flex items-center gap-1 text-[10px] md:text-xs text-gray-400 mb-2">
                      <span className="text-yellow-500 font-bold">⭐ {item.rating?.rate}</span>
                      <span>({item.rating?.count})</span>
                    </div>
                    
                    <div className="text-lg md:text-xl font-black text-gray-900">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>
                </div>
              </Link>

              
              <div className="p-3 md:p-5 pt-0">
                <button
                  onClick={(e) => {
                    handleMoveToCart(item.id , e)
                  }}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-xs md:text-sm font-bold transition-colors active:scale-95"
                >
                  Move to Cart
                </button>
              </div>
               <button
                  onClick={() => {
                    remFromWish(item.id)
                  }}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-xs md:text-sm font-bold transition-colors active:scale-95"
                >
                  Remove from whishlist
                </button>
            </div>
          ))}
        </div>

        </>
    )
}