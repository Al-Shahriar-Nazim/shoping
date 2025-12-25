import { Suspense, useState } from "react";
import "./App.css";
import Products from "./components/Products";
import { HiOutlineHeart } from "react-icons/hi";

function App() {
  const productsPromised = fetch("data.json").then((res) => res.json());
  const [marked, setMarked] = useState([]);
  const [amount,setAmount] = useState(0);

  const handleMarker = (product) => {
    // console.log(product);
    const newMarked = [...marked, product];
    setMarked(newMarked);
  };

  const HandleAmmount = (currentBidPrice) =>{
// console.log(currentBidPrice)
const newAmmount = amount+currentBidPrice;
setAmount(newAmmount);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <div className="container mx-auto gap-x-5 flex">
        <div className="w-[70%]">
          <Suspense fallback={<p>loading..</p>}>
            <Products
            HandleAmmount={HandleAmmount}
              handleMarker={handleMarker}
              productsPromised={productsPromised}
            ></Products>
          </Suspense>
        </div>
        <div className="w-[30%] p-5 m-5 shadow-2xl">
          <h3 className="flex items-center gap-x-3 text-xl justify-center text-blue-400 font-semibold">
            <HiOutlineHeart />
            Favourite items
          </h3>
          <h3>Total selected items :{marked.length}</h3>
          <div className="divider"></div>
          <div>
            {marked.map((mark) => (
              <div className="border rounded-xl m-5 p-5 flex items-center gap-x-3">
                <div>
                  <img src={mark.image} className="w-16 h-16 rounded" alt="" />
                </div>
                <div className="text-xs">
                  <p className="text-[16px] font-semibold">{mark.title}</p>
                  <p>$ {mark.currentBidPrice}</p>
                  <p>Bids : {mark.bidsCount}</p>
                  </div>
              </div>
            ))}
          </div>
           <div className="divider"></div>
           <div>
            <h3 className="text-xl">Total Bids Amount :${amount}</h3>
           </div>
        </div>
      </div>
    </>
  );
}

export default App;
