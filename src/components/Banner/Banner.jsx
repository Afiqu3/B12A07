import React from "react";
import bgShadow from '../../assets/bg-shadow.png';
import bannerLogo from '../../assets/banner-main.png';

const Banner = () => {
  return (
    <div
      className="hero bg-black max-w-7xl mx-auto py-15 rounded-3xl relative"
      style={{
        backgroundImage: `url(${bgShadow})`
      }}
    >
      <div className="w-40 absolute top-0"><img src={bannerLogo} alt="" /></div>
      <div className="hero-content text-neutral-content text-center mt-35">
        <div className="max-w-4xl">
          <h1 className="mb-5 text-4xl font-bold">Assemble Your Ultimate Dream 11 Cricket Team</h1>
          <p className="mb-5">
           Beyond Boundaries Beyond Limits
          </p>
          <div className="py-1 border-1 border-[#E7FE29] w-40 mx-auto rounded-xl">
            <button className="btn bg-[#E7FE29] !border-none">Claim Free Credit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
