import { useEffect, useState } from "react"
import { foodData } from "../data/foodData";
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../redux/slices/CategorySlice";
const Categorymenu = () => {
  const [categoris, setcategoris] = useState([]);

  const listUniqCategory = () => {
    const unicCategoris = [...new Set(foodData.map((food) => food.category))];
    setcategoris(unicCategoris);
    console.log(unicCategoris);['Lunch', 'Breakfast', 'Dinner', 'Snacks']
  };

  useEffect(() => {
    listUniqCategory();
  }, []);

  const dispatch = useDispatch();
  const delectedCategory = useSelector((state) => state.category.category);

  return (
    <div className='mx-6 '>
      <h3 className='text-xl font-semibold'>Find The Best Food</h3>
      <div className='my-5  flex gap-4 overflow-x-scroll scroll-smooth lg:overflow-x-hidden rfole'>
        <button
          onClick={() => dispatch(setCategory("All"))}
         className={`px-3 py-2 text-center bg-gray-200 font-bold rounded-lg hover:bg-green-500 hover:text-white ${delectedCategory === categoris && "bg-green-500 text-white"}`}>
          All
        </button>
        {categoris.map((categoris, index) => {
          return (
            <button
              onClick={() => dispatch(setCategory(categoris))}
              key={index} className={`px-1 py-1 text-center bg-gray-200 font-bold rounded-lg hover:bg-green-500 hover:text-white ${delectedCategory === categoris && "bg-green-500 text-white"}`}>
              {categoris}
            </button>
          )
        })
        }
      </div>
    </div>
  );
};

export default Categorymenu
