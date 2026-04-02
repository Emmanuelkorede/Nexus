import { Navbar } from "../components/Navbar";
import { Link } from "react-router";
import { useAppProvider } from "./AppPrrovider";
import { useSearchParams } from "react-router";
import { useNavigate } from "react-router";


export default function Products() {
  const { items, loading, error, addToCart, addToWish } = useAppProvider();
  const [searchParams] = useSearchParams(); 
  const navigate = useNavigate();

  const activeCategory = searchParams.get('category') || 'all' ;

  const displayed = activeCategory === 'all' ? items : items.filter(item => item.category === activeCategory) ;
  const categories = ['all' , ...new Set(items.map(i => i.category))]

  if (loading) return (
    <div className="flex flex-col gap-6 h-screen items-center justify-center font-bold text-gray-500">
      Loading Nexus Products...
      <div className="animate-spin w-8 h-8 rounded-full border-4 border-green-500 border-t-transparent"></div>
    </div>
  );
  
  if (error) return (
    <div className="p-10 text-center text-red-500 font-semibold">
      Something went wrong. Please try again.
    </div>
  );
  
  if (!items) return <p className="text-center p-10">No items found.</p>;

  return (
    <div className="bg-slate-50 min-h-screen">
      <title>Products | Nexus</title>
      <Navbar />      

      <div className="sticky top-[64px] z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 overflow-x-auto no-scrollbar">
          <span className="text-xs font-black uppercase text-gray-400 mr-2 hidden md:block">Filter:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => navigate(cat === 'all' ? '/products' : `/products?category=${cat}`)}
              className={`
                whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 capitalize
                ${activeCategory === cat 
                  ? 'bg-[#01412d] text-white shadow-md shadow-green-900/20 scale-105' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-transparent'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-3 md:p-6 lg:p-8">
        
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {displayed.map((item) => (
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
                    addToCart(item.id, e);
                  }}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-xs md:text-sm font-bold transition-colors active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
               <button
                  onClick={() => {
                    addToWish(item);
                  }}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-xs md:text-sm font-bold transition-colors active:scale-95"
                >
                  ❤️
                </button>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}