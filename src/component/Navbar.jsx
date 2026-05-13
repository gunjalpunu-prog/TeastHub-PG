import { useDispatch } from "react-redux"
import { setSerach } from "../redux/slices/SearchSlice"
const Navbar = () => {
 const dispatch = useDispatch();
  return (
   
    <nav className="flex flex-col lg:flex-row py-3 justify-between mx-6 mb-6">
      <div>
         <h3 className="flex-lg font-bold  text-gray-600">{ new Date().toUTCString().slice(0,16)}</h3>
         <h1 className="text-2xl font-bold">TasteHub</h1>
      </div>
      <div>
      <input onChange={(e)=> dispatch(setSerach(e.target.value))} className="p-3 border border-gray-400text-sm rounded-lg outline-none w-full lg:w-[25vw]" type="search" name="search" placeholder="search Here" autoComplete="off" />
      </div>
    </nav>
  )
}

export default Navbar
