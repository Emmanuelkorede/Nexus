import { Link } from "react-router"
import { Navbar } from "../components/Navbar"

export default function NotFoundPage() {
    return(
        <>
        <Navbar />
            <div className="flex flex-col items-center justify-center  bg-white min-h-screen">
                <h1 className="text-2xl font-bold text-gray-500">Page Not Found</h1>
                <button className="px-4 py-3 bg-green-500 font-semibold active:scale-95 hover:bg-green-600 text-white rounded mt-6"> <Link to='/'> Back to Home</Link> </button>
            </div>
        </>
    )
}