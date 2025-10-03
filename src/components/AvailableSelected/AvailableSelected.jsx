import React from "react";

const AvailableSelected = ({ toggleBtn, handleToggleBtn, purchasedPlayers }) => {
  return (
    <div>
      <div className="mt-22 mb-9 max-w-7xl mx-auto flex justify-between items-center font-bold">
        <h1 className="text-2xl">{toggleBtn ? "Available Players" : `Selected Player (${purchasedPlayers.length}/6)`}</h1>
        <div>
          <button onClick={() => handleToggleBtn(true)} className={`px-7 py-3.5 border-1 border-gray-400 border-r-0 rounded-l-2xl cursor-pointer ${toggleBtn ? "bg-[#E7FE29]" : ""}`}>
            Available
          </button>
          <button onClick={() => handleToggleBtn(false)} className={`px-7 py-3.5 border-1 border-gray-400 border-l-0 rounded-r-2xl cursor-pointer ${!toggleBtn ? "bg-[#E7FE29]" : ""}`}>
            Selected (<span>{purchasedPlayers.length}</span>)
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvailableSelected;
