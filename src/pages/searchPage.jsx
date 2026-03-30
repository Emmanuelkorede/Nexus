import { useAppProvider } from "./AppPrrovider";
import { useSearchParams } from "react-router";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";

export default function SearchResults() {
    const { items , addToCart } = useAppProvider();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q")?.toLowerCase() || "";
    const naigate = useNavigate()
    
    const results = items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
    );

    
    
 
    return(
        <>
        <Navbar />

        <div className="max-w-7xl mx-auto p-3 md:p-6 lg:p-8"> 
        
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {results.map((result) => (
                <div 
                key={result.id} 
                className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden border border-transparent hover:border-green-100"
                >
                
                <Link to={`/products/${result.id}`} className="flex flex-col flex-1">
                    <div className="h-40 md:h-52 w-full p-4 flex items-center justify-center bg-gray-50/50">
                    <img
                        src={result.image}
                        alt={result.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    </div>

                    <div className="p-3 md:p-5 flex flex-col flex-1">
                    <h3 className="text-gray-800 font-bold text-sm md:text-base line-clamp-2 mb-2 group-hover:text-green-600 transition-colors">
                        {result.name}
                    </h3>
                    
                    <div className="mt-auto">
                        <div className="flex items-center gap-1 text-[10px] md:text-xs text-gray-400 mb-2">
                        <span className="text-yellow-500 font-bold">⭐ {result.rating?.rate}</span>
                        <span>({result.rating?.count})</span>
                        </div>
                        
                        <div className="text-lg md:text-xl font-black text-gray-900">
                        ${result.price.toFixed(2)}
                        </div>
                    </div>
                    </div>
                </Link>

                
                <div className="p-3 md:p-5 pt-0">
                    <button
                    onClick={(e) => {
                        addToCart(result.id, e);
                    }}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-xs md:text-sm font-bold transition-colors active:scale-95"
                    >
                    Add to Cart
                    </button>
                </div>
                </div>
            ))}
            </div>
        </div>
        {results.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-screen">
            
                <p className="text-2xl font-bold text-gray-500">There are no results for “{query}”.</p>
                <button onClick={() => naigate('/products') } className="px-4 py-3 bg-green-500 font-semibold active:scale-95 hover:bg-green-600 text-white rounded mt-6">Go home</button>
            </div>
        )}
        </>
    )
}