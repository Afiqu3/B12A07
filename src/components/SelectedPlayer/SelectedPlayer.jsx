import React from "react";
import deleteImg from "../../assets/Frame.png";

const SelectedPlayer = ({ player, removePlayer }) => {
  const handlePlayer = () => {
    removePlayer(player);
  };
  return (
    <div className="flex justify-between items-center p-6 border-1 border-[#1313131a] rounded-xl mb-6">
      <div className="flex items-center">
        <img
          className="w-20 h-20 rounded-xl"
          src={player.player_image}
          alt=""
        />
        <div className="ml-6">
          <h3 className="text-lg text-[#131313] font-bold">
            {player.player_name}
          </h3>
          <p className="text-xs text-[#13131399]">{player.playing_role}</p>
        </div>
      </div>
      <div>
        <button className="cursor-pointer" onClick={() => handlePlayer()}>
          <img src={deleteImg} alt="" />
        </button>
      </div>
    </div>
  );
};

export default SelectedPlayer;
