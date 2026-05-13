import { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";
const Success = () => {
  const [loding, setLoding] = useState("true");
  useEffect(() => {
    setTimeout(() => {
      setLoding(false);
    }, 3000);
  })
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      {
        loding ? (<PropagateLoader />) : (<div>

          <h2 className='text-3xl text-center font-semibold mb-4 '> Order sucessful!</h2>
          <p>Your order has been sucessfully placed</p>
        </div>)
      }

    </div>
  )
}

export default Success
