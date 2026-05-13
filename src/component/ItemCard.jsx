import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux"
import { removeCart } from "../redux/slices/CardSlice";
import { incrementQty } from "../redux/slices/CardSlice";
import { decrementQty } from "../redux/slices/CardSlice";
import toast from "react-hot-toast";
const ItemCard = ({ id, name, image, qty, price }) => {
    const dispatch = useDispatch();
    return (
        <div className="flex mb-3  gap-2 shadow-md rounded-lg p-2 ">
            <MdDelete
                onClick={() => {
                    dispatch(removeCart({ id, image, price, name, qty }));
                    toast(` ${name} Removed`, {
                        icon: '👋',
                    });
                }
                }
                className="absolute right-7 text-gray-600 cursor-pointer"
            />
            <img src={image} alt="" className='w-[50px] h-[50px] ' />
            <div className="leading-5">
                <h2 className="font-bold text-gray-800 ">{name}</h2>
                <div className="flex justify-between items-center w-full">
                    <span className="text-green-500 font-bold  ">₹{price}</span>
                    <div className="flex justify-center items-center gap-2  absolute right-7">
                        <FaMinus onClick={() => qty > 1 ? dispatch(decrementQty({ id })) : qty = 0} className="border-2 border-gray-600 hover:text-white hover:bg-green-500 hover:border-none rounded-md p-1 text-xl transition-all ease-linear cursor-pointer" />
                        <span>{qty}</span>

                        <FaPlus onClick={() => qty >= 1 ? dispatch(incrementQty({ id })) : qty = 0} className="border-2 border-gray-600 hover:text-white hover:bg-green-500 hover:border-none rounded-md p-1 text-xl transition-all ease-linear cursor-pointer" />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default ItemCard
