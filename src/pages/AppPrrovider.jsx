import { useContext , createContext , useState, Children } from "react";
import { useFetch } from "../components/useFetch";
import { useNavigate } from "react-router";
import {useLocalStorage} from './../components/useLocalStorage' ;
import toast from "react-hot-toast";

export const AppContext = createContext(null) ;

export function AppProvider({children}) {

    const {data , loading , error} = useFetch(
        'https://dummyjson.com/products?limit=20' 
    )
    const [cart , setCart ] = useLocalStorage('nexus-cart' ,{})
    const [searchQuery , setsearchQuery] = useState('') ;
    const [wishlist , setWishlist] = useLocalStorage('nexus-wishlist' , [])
    const navigate = useNavigate() ;

    const items = data?.products?.map(p => ({
        id:          p.id,
        name:        p.title,
        price:       p.price,
        image:       p.thumbnail,   
        rating:      { rate: p.rating, count: p.stock },
        category:    p.category,
        description: p.description,
        })) ?? []


    const totalCartQuantiy = Object.values(cart).reduce((acc , qty) => acc + qty , 0 )

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${searchQuery}`); 
        }
    }

    const addToWish = (item) => {
    setWishlist((prev) => {

      const isAlreadyFav = prev.find((pre) => pre.id === item.id) ;
      if (isAlreadyFav) return prev ; 
      return [ ...prev , item]
    }) ;

    toast.success('added to wishlist! ❤️') ;
    }

    const remFromWish = (itemid) => {
        const newWishList = wishlist.filter( i => i.id !== itemid) ;
        setWishlist(newWishList)
    }

    const  addToCart = (itemdId , e) => {
        e.preventDefault()
        e.stopPropagation()

        setCart((prevCart) => {
            const cartQuatity = prevCart[itemdId] ||0 
            return {...prevCart , [itemdId] : cartQuatity + 1}
        }) ;

        toast.success('added to cart! 🛒') ;
    }

    const removeFromCart = (itemdId) => {
        setCart((prevCart) => {
            const cartQuatity = prevCart[itemdId] ||0 
            if(cartQuatity <=0) return prevCart

            return {...prevCart , [itemdId] : cartQuatity - 1}
        })
    }

    const clearCart = () => {
        setCart({})
    }

    return (
        <AppContext.Provider value={{addToCart ,loading , data , error, items , cart , removeFromCart, clearCart  , setsearchQuery , searchQuery, handleSearch , totalCartQuantiy , addToWish , wishlist , remFromWish}}>
            {children}
        </AppContext.Provider>
    )
}


export function useAppProvider() {
    return useContext(AppContext)
}