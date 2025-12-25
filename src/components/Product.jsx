import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { PiHeartStraightBreakFill } from "react-icons/pi";

const Product = ({ product, handleMarker,HandleAmmount }) => {
  const [heart, setHeart] = useState(false);
  // console.log(product)
  const { title, description, currentBidPrice, timeLeft, bidsCount, image } =
    product;
  const handleHeart = () => {
    setHeart(!heart);
  };
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{description}</p>
          <div>
            <h3>${currentBidPrice}</h3>
          </div>
          <div className="card-actions justify-end">
            <button onClick={()=>{
                handleHeart();
                handleMarker(product);
                HandleAmmount(product.currentBidPrice);
            }}>
              {/* {
                    heart?
                    :  
                } */}
              {heart ? (
                // <PiHeartStraightBreakFill size={20} />
                //  <FaRegHeart size={20} className="text-red-500"/>
                <p className="text-[15px]">❤️</p>
              ) : (
                <FaRegHeart size={20} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
