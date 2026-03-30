import { useContext , createContext , useState, Children } from "react";
import { useFetch } from "../components/useFetch";
import { useNavigate } from "react-router";
import {useLocalStorage} from './../components/useLocalStorage'

export const AppContext = createContext(null) ;

export function AppProvider({children}) {

    const {data , loading , error} = useFetch(
        'https://fakestoreapi.com/products' 
    )
    const [cart , setCart ] = useLocalStorage('nexus-cart' ,{})
    const [searchQuery , setsearchQuery] = useState('')
    const navigate = useNavigate() ;

    const items = data?.map(p =>({
        id : p.id ,
        name : p.title ,
        price : p.price ,
        image :p.image ,
        rating : p.rating ,
        category : p.category ,
        description : p.description
    }) ) ?? []

    const totalCartQuantiy = Object.values(cart).reduce((acc , qty) => acc + qty , 0 )

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${searchQuery}`); 
        }
    }


    const  addToCart = (itemdId , e) => {
        e.preventDefault()
        e.stopPropagation()

        setCart((prevCart) => {
            const cartQuatity = prevCart[itemdId] ||0 
            return {...prevCart , [itemdId] : cartQuatity + 1}
        })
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
        <AppContext.Provider value={{addToCart ,loading , data , error, items , cart , removeFromCart, clearCart  , setsearchQuery , searchQuery, handleSearch , totalCartQuantiy}}>
            {children}
        </AppContext.Provider>
    )
}


export function useAppProvider() {
    return useContext(AppContext)
}