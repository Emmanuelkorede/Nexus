 import { NavLink , Link } from 'react-router'
import { useAppProvider } from '../pages/AppPrrovider'

export  function Navbar() {

    const {setsearchQuery, handleSearch , totalCartQuantiy} = useAppProvider() ;

    const handleKeyPress = (e) => {
        if(e.key === 'Enter') {
            handleSearch(e)
        }
    }

    return (
        <nav className='flex justify-between items-center px-4 md:px-8 py-3 bg-[#01412d] gap-4 md:gap-10 sticky top-0 z-50'>
            
            
            <div className='flex-shrink-0'>
                <Link to='/' className='flex items-center gap-1 group'>
                    <div className='font-black text-3xl text-white tracking-tighter'>
                        <span className='border-2 border-white px-1 mr-1 italic'>N</span>
                        <span className='hidden md:inline-block'>Nexus</span>
                    </div>
                </Link>
            </div>


            <div className='flex flex-1 max-w-3xl h-10'>
                <input 
                    className='w-full px-4 rounded-l-md outline-none font-semibold text-gray-800 text-md bg-white'
                    placeholder="Search"
                    onChange={(e) => setsearchQuery(e.target.value)}
                    onKeyDown={(e) => handleKeyPress(e)}
                />
                <button 
                    onClick={(e) => handleSearch(e)}
                    className='bg-[#bcffd0] hover:bg-[#a5e9b9] px-4 md:px-6 rounded-r-md flex items-center justify-center transition-colors'
                >
                    <span className="text-xl font-bold">→</span>
                </button>
            </div>


            <div className='flex items-center gap-6'> 
                <NavLink to='/cart' className='flex items-center gap-2 relative group'>
                    
                    <div className='relative'>
                        
                        <svg className="w-8 h-8 md:w-9 md:h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        

                        {totalCartQuantiy > 0 && (
                            <div className='absolute -top-1 -right-1 bg-[#bcffd0] text-[#01412d] text-[10px] md:text-xs font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#01412d]'>
                                {totalCartQuantiy}
                            </div>
                        )}
                    </div>
                    
                    <span className='text-white font-bold text-sm md:text-base hidden sm:block'>Cart</span>
                </NavLink>
                <NavLink to='/products' className='text-green-500 font-bold text-sm md:text-base hidden sm:block bg-white px-4 py-2 rounded-md hover:bg-green-100 transition-colors'>Shop Now</NavLink>
            </div>
        </nav>
    );
}
