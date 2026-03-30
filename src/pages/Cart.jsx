import { useAppProvider } from "./AppPrrovider";
import { Navbar } from "../components/Navbar";

export default function Cart() {
    const {cart , items , removeFromCart , addToCart , clearCart , totalCartQuantiy} = useAppProvider() ;

    const cartItem = items.filter((item) => cart[item.id] > 0) ;

    const totalPrice = items.reduce((acc , item) => {
        const quantity = cart[item.id] || 0
        return acc + (item.price * quantity)
    } , 0)

    
    
return (
    <div className="bg-slate-100 min-h-screen pb-10">
      <title>Cart  | Nexus</title>
      <Navbar />

      <main className="max-w-6xl mx-auto p-4 md:p-6 lg:flex lg:gap-6">
        
        
        <div className="lg:w-3/4 flex flex-col gap-1">
          <div className="bg-white p-4 rounded-t-lg border-b border-gray-100">
            <h1 className="text-xl font-bold text-gray-800">
              Cart ({totalCartQuantiy || 0})
            </h1>
          </div>

          {cartItem.length > 0 ? (
            cartItem.map((item) => (
              <div key={item.id} className="bg-white p-4 flex flex-col border-b border-gray-100 last:rounded-b-lg">
                <div className="flex gap-4">
                  
                  <div className="w-24 h-24 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>

                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-sm md:text-base text-gray-700 line-clamp-2">{item.name}</h3>
                      <div className="text-right">
                        <p className="text-lg font-bold">${item.price.toFixed(2)}</p>
                        
                      </div>
                    </div>
                    
                    <p className="text-xs text-green-600 mt-1">In Stock</p>
                    <p className="text-[10px] text-green-500 font-bold uppercase tracking-tighter mt-1">Nexus Express</p>
                  </div>
                </div>

                
                <div className="flex justify-between items-center mt-4">
                  <button 
                    onClick={() => removeFromCart(item.id)} 
                    className="flex items-center gap-2 text-green-500 hover:text-green-600 text-sm font-bold transition-colors uppercase"
                  >
                    <span className="text-lg">🗑</span> Remove
                  </button>

                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      disabled={cart[item.id] <= 1}
                      className={`w-8 h-8 flex items-center justify-center rounded shadow-sm font-bold ${cart[item.id] <= 1 ? 'bg-gray-100 text-gray-300' : 'bg-green-500 text-white hover:bg-green-600'}`}
                    >
                      -
                    </button>
                    <span className="font-bold w-4 text-center">{cart[item.id]}</span>
                    <button 
                      onClick={(e) => addToCart(item.id, e)}
                      className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded shadow-sm hover:bg-green-600 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white p-10 text-center rounded-b-lg">
              <p className="text-gray-500 mb-4">Your cart is empty!</p>
              <button className="bg-green-500 text-white px-6 py-2 rounded font-bold uppercase">Start Shopping</button>
            </div>
          )}

          {cartItem.length > 0 && (
            <button 
              onClick={clearCart}
              className="mt-4 self-start text-xs text-green-500 font-bold hover:underline"
            >
              CLEAR ENTIRE CART
            </button>
          )}
        </div>

        
        {cartItem.length > 0 && (
          <div className="lg:w-1/4 mt-6 lg:mt-0">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-4">
              <h2 className="text-sm font-bold text-gray-500 uppercase border-b pb-2 mb-4">Cart Summary</h2>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-700 font-medium">Subtotal</span>
                <span className="text-xl font-bold text-gray-900">
                  ${totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
              
              <p className="text-[10px] text-gray-400 mb-4 italic">Delivery fees not included yet.</p>

              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded shadow-md font-bold text-sm transition-all active:scale-[0.98] uppercase">
                Checkout (${totalPrice.toLocaleString()})
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}