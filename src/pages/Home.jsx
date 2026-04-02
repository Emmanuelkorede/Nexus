import { Navbar } from "../components/Navbar";
import { useFetch } from "../components/useFetch";
import elect from './../assets/images/Gemini_Generated_Image_f0recwf0recwf0re.png';
import jewelery from './../assets/images/Gemini_Generated_Image_3m20ok3m20ok3m20.png';
import mens from './../assets/images/Gemini_Generated_Image_4987cr4987cr4987.png';
import womens from './../assets/images/Gemini_Generated_Image_dts6wddts6wddts6.png';
import beauty from './../assets/images/Gemini_Generated_Image_j2nykkj2nykkj2ny.png'
import furniture  from './../assets/images/Gemini_Generated_Image_qyqawiqyqawiqyqa.png'
import groceries from './../assets/images/Gemini_Generated_Image_t1k25st1k25st1k2.png'
import fragrance from './../assets/images/Gemini_Generated_Image_t1k25st1k25st1k2.png'
import { useNavigate } from "react-router";
import { useAppProvider } from "./AppPrrovider";
import { Link } from "react-router";

export default function Home() {
    // 1. Fetch the data (Array of objects)
    const { data, loading, error } = useFetch(
        'https://dummyjson.com/products/categories'
    );
    const { items } = useAppProvider();
    const navigate = useNavigate();

    // 2. Extract slugs for the UI logic
    const categories = data?.map(cat => cat.slug) ?? [];

    if (loading) return (
        <div className="flex flex-col gap-6 h-screen items-center justify-center bg-slate-50">
            <p className="animate-pulse font-bold text-green-700">Loading Categories...</p>
            <div className="animate-spin w-8 h-8 rounded-full border-4 border-green-500 border-t-transparent"></div>
        </div>
    );

    if (error) return <p className="text-center p-10 text-red-500">Error loading categories</p>;

    // Note: DummyJSON slugs differ from FakeStoreAPI. 
    // I've mapped common ones here; ensure these match your asset needs.
    const imageMap = {
        // DummyJSON Category Slugs
        "beauty": beauty,
        "fragrances": fragrance,
        "furniture": furniture,
        "groceries": groceries,
        "smartphones": elect,
        "laptops": elect,
        "mens-shirts": mens,
        "mens-shoes": mens,
        "mens-watches": mens,
        "womens-dresses": womens,
        "womens-shoes": womens,
        "womens-bags": womens,
        "womens-jewellery": jewelery,
        "tops": womens
    };

    const featured = [...items].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4);

    return (
        <div className="bg-slate-50 min-h-screen">
            <title>Home | Nexus</title>
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 py-10">
                <h2 className="text-2xl font-black text-gray-800 mb-8 uppercase tracking-tight border-l-4 border-green-600 pl-4">
                    Shop by Category
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
                    {/* 3. Use the extracted 'categories' array here */}
                    {categories.slice(0, 4).map((cat) => (
                        <div
                            key={cat}
                            className="group relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer bg-white"
                            onClick={() => navigate(`/products?category=${cat}`)}
                        >
                            <div className="w-full h-full">
                                <img
                                    src={imageMap[cat] || elect} // Fallback to 'elect' if slug not in map
                                    alt={cat}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full">
                                <div className="text-xs font-bold text-green-400 uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                                    Explore
                                </div>
                                <h3 className="text-white text-lg md:text-2xl font-black capitalize leading-tight">
                                    {cat.replace('-', ' ')}
                                </h3>
                                <div className="h-1 w-0 group-hover:w-12 bg-green-500 transition-all duration-300 mt-2 rounded-full" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Rated Section */}
            <section className="max-w-6xl mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight border-l-4 border-green-600 pl-4">
                        Top Rated
                    </h2>
                    <Link to="/products" className="text-sm font-bold text-green-700 hover:underline">
                        View All Products →
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {featured.map(item => (
                        <Link
                            to={`/products/${item.id}`}
                            key={item.id}
                            className="group bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col"
                        >
                            <div className="relative h-40 w-full mb-4 flex items-center justify-center overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute top-0 right-0 bg-yellow-400 text-[10px] font-black px-2 py-1 rounded-bl-lg uppercase">
                                    ⭐ {item.rating.rate}
                                </div>
                            </div>

                            <div className="flex flex-col flex-1">
                                <h3 className="text-sm font-bold text-gray-800 line-clamp-2 mb-2 group-hover:text-green-700 transition-colors">
                                    {item.name}
                                </h3>
                                <div className="mt-auto flex items-center justify-between">
                                    <p className="text-lg font-black text-gray-900">
                                        ${item.price.toFixed(2)}
                                    </p>
                                    <span className="text-[10px] text-gray-400 font-medium">
                                        {item.rating.count} reviews
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}