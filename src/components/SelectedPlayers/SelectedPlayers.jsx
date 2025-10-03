import React from "react";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";

const SelectedPlayers = ({ removePlayer, purchasedPlayers, handleToggleBtn }) => {
  //   console.log(purchasedPlayers);
  return (
    <div className="max-w-7xl mx-auto">
      {purchasedPlayers.map((player, idx) => (
        <SelectedPlayer
          key={idx}
          removePlayer={removePlayer}
          player={player}
        ></SelectedPlayer>
      ))}
      <div className="py-1 border-1 border-gray-300 w-40 rounded-xl text-center mb-4" onClick={() => handleToggleBtn(true)}>
        <button className="btn bg-[#E7FE29] !border-none">
          Add more players
        </button>
      </div>
    </div>
  );
};

export default SelectedPlayers;
