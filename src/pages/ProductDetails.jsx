import { Navbar } from "../components/Navbar";
import { useAppProvider } from "./AppPrrovider";
import { useParams ,useNavigate } from "react-router";
import { Link } from "react-router";
import { useEffect } from "react";

export default function ProductDt() {
    const {items , addToCart , removeFromCart , cart} = useAppProvider() ;
    const {id} = useParams() ;
    const navigate = useNavigate() ;

    const item = items.find((item) => item.id === Number(id)) ;
    const relatedItems = items.filter((items) =>
         items.category === item.category && items.id !==item.id
    )

    useEffect(() => {
        window.scrollTo(0, 0)
    } , [id])
    
    const handleBuyNow = (itemId , e) => {
        addToCart(itemId , e) 
        navigate('/cart')
    }
return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <title>ProductDetails | Nexus</title>
      <Navbar />

      <main className="flex-1 p-3 md:p-6 lg:p-8 flex flex-col gap-6 max-w-7xl mx-auto w-full">
        
        
        <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row md:max-h-[75vh]">
          
          
          <div className="w-full md:w-5/12 bg-gray-50 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100">
            <img
              src={item.image}
              alt={item.name}
              className="max-h-64 md:max-h-full w-auto object-contain"
            />
          </div>

          
          <div className="w-full md:w-7/12 p-5 md:p-8 flex flex-col overflow-y-auto">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded">
                {item.category}
              </span>
              <div className="text-sm font-medium text-gray-500">
                ⭐ {item.rating?.rate} ({item.rating?.count})
              </div>
            </div>

            <h1 className="text-xl md:text-3xl font-black text-gray-900 leading-tight mb-4">
              {item.name}
            </h1>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 line-clamp-4 md:line-clamp-none">
              {item.description}
            </p>

            
            <div className="mt-auto pt-6 border-t border-gray-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  ${item.price.toFixed(2)}
                </span>

                
                <div className="flex items-center gap-3 bg-gray-100 p-1 rounded-lg">
                  {cart[item.id] > 0 ? (
                    <>
                      <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm hover:text-red-500">-</button>
                      <span className="font-bold text-sm">{cart[item.id]}</span>
                      <button onClick={(e) => addToCart(item.id, e)} className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded shadow-sm">+</button>
                    </>
                  ) : (
                    <button 
                      onClick={(e) => addToCart(item.id, e)}
                      className="px-5 py-2 bg-green-500 text-white text-sm font-bold rounded-md hover:bg-green-600 transition-all"
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>

              <button
                onClick={(e) => handleBuyNow(item.id, e)}
                className="w-full py-3 bg-gray-900 text-white rounded-lg font-bold hover:bg-black transition-transform active:scale-[0.99]"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        
        <section>
          <h2 className="text-lg font-bold mb-4 text-gray-800 ml-1">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedItems.slice(0, 3).map((related) => (
              <Link
                to={`/products/${related.id}`}
                key={related.id}
                className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-all group"
              >
                <div className="h-44 w-full flex items-center justify-center mb-4">
                  <img
                    src={related.image}
                    alt={related.name}
                    className="max-h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="font-bold text-gray-800 text-base mb-1 truncate">{related.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-extrabold">${related.price.toFixed(2)}</span>
                  <span className="text-xs text-gray-400 font-medium">View Details →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );


}