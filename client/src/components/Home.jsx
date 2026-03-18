import { motion } from "framer-motion";
// import React from "react";
import { delivery, heroBg } from "../assets";
import { buttonClick, staggerFadeInOut } from "../animations";
import { randomData } from "../utils/styles";
import React, { useMemo } from "react";

const Home = () => {
  const shuffledData = useMemo(() => {
    return [...randomData].sort(() => 0.5 - Math.random()).slice(0, 6);
  }, []);

  return (
    <motion.div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="flex flex-col items-start justify-start gap-6">
        <div className="px-4 py-1 flex items-center justify-center gap-2 bg-orange-100 rounded-full">
          <p className="text-lg font-semibold text-orange-500">Free Delivery</p>
          <div className=" w-10 h-10 flex items-center justify-center rounded-full bg-primary shadow-md">
            <img src={delivery} alt="" className="w-full h-full" />
          </div>
        </div>
        <p className="text-[48px] text-black md:text-[72px] font-sans font-extrabold tracking-wider">
          The Fastest Delivery in{" "}
          <span className="text-orange-600"> Your City</span>
        </p>
        <p className="text-textColor text-lg">
          Welcome to Food Deliveriya - where delicious meets nutritious! Browse
          our wide selection of wholesome meals crafted to fuel your active
          lifestyle. From hearty salads to protein-packed entrees, we've got
          something to satisfy every craving while keeping you energized and
          ready to conquer your day. Order now for a taste that's as good for
          your body as it is for your taste buds!{" "}
        </p>
        <motion.button
          {...buttonClick}
          className="bg-gradient-to-bl from-orange-400 to-orange-600 px-4 py-2 rounded-xl text-base font-semibold"
        >
          Order Now
        </motion.button>
      </div>

      <div className=" py-2 flex-1 flex items-center justify-end relative">
        <img
          className="absolute top-0 right-0 md:-right-50 w-full h-1000 md:w-650 md:h-650 "
          src={heroBg}
          alt=""
        />

        <div className=" w-full md:w-460 ml-0 flex flex-wrap items-center justify-center gap-4 gap-y-14">
          {/* {randomData &&
            randomData.map((data, i) => (
              <motion.div
                key={i}
                {...staggerFadeInOut(i)}
                className="w-12 h-36 md:h-auto md:w-190 p-4 bg-lightOverlay backdrop-blur-md rounded-3xl flex flex-col items-center justify-center drop-shadow-lg"
              >
                <img
                  src={data.imageURL}
                  className="w-12 h-12 md:w-32 md:h-32 md:mt-16 object-contain"
                  alt=""
                />
                <p className=" text-sm lg:text-xl font-semibold text-textColor">
                  {data.product_name.slice(0, 14)}
                </p>

                <p className="text-[12px] text-center  md:text-base text-lighttextGray font-semibold  capitalize">
                  {data.product_category}
                </p>

                <p className="text-sm  font-semibold text-headingColor">
                  <span className="text-xs text-red-600">$</span>{" "}
                  {data.product_price}
                </p>
              </motion.div>
            ))} */}

          {shuffledData &&
            shuffledData.map((data, i) => (
              <motion.div
                {...staggerFadeInOut(i)}
                key={data.id || i} // Moved key down here so it doesn't get overwritten
                className="w-12 h-36 md:h-auto md:w-190 p-4 bg-lightOverlay backdrop-blur-md rounded-3xl flex flex-col items-center justify-center drop-shadow-lg"
              >
                <img
                  src={data.imageURL}
                  className="w-12 h-12 md:w-32 md:h-32 md:mt-16 object-contain"
                  alt=""
                />
                <p className=" text-sm lg:text-xl font-semibold text-textColor">
                  {data.product_name.slice(0, 14)}
                </p>

                <p className="text-[12px] text-center  md:text-base text-lighttextGray font-semibold  capitalize">
                  {data.product_category}
                </p>

                <p className="text-sm  font-semibold text-headingColor">
                  <span className="text-xs text-red-600">$</span>{" "}
                  {data.product_price}
                </p>
              </motion.div>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
