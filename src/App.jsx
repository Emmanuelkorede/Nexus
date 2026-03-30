import { Routes , Route } from 'react-router' ;
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDt from './pages/ProductDetails';
import Products from './pages/Product';
import SearchResults from './pages/searchPage';
import NotFoundPage from './pages/NotFound';

function App() {

  return (
    <>
      <Routes>
        <Route index element={<Home />}></Route>
        <Route path='products'  element={<Products />}/>
        <Route path='cart'  element={<Cart />}/>
        <Route path='/products/:id'  element={<ProductDt />}/>
        <Route path='/search'  element={<SearchResults />}/>
        <Route path='*'  element={<NotFoundPage />}/>
      </Routes>
    </>
  )
}

export default App
