import React, { useState } from "react";
import userImg from "../../assets/user-1.png";
import flagImg from "../../assets/report-1.png";
import { toast } from "react-toastify";

const PlayerCard = ({ player, availableBalance, setAvailableBalance, purchasedPlayers, setPurchasedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleIsSelected = (player) => {
    const price = parseInt(player.price.split("USD").join("").split(",").join(""));
    // console.log(price);
    if(availableBalance < price) {
        alert("Not enough balance")
        return;
    }
    if(purchasedPlayers.length === 6) {
      toast("Already 6 player Added");
      return;
    }
    setIsSelected(true);
    setAvailableBalance(availableBalance - price);
    setPurchasedPlayers([...purchasedPlayers, player]);
  };
  return (
    <div className="card bg-base-100 shadow-sm p-6">
      <figure>
        <img
          src={player.player_image}
          alt=""
          className="w-full h-[300px] object-cover rounded-xl"
        />
      </figure>
      <div className="mt-6">
        <div className="flex items-center mb-6">
          <img className="w-7 h-7 rounded-full" src={userImg} alt="" />
          <h2 className="card-title ml-4">{player.player_name}</h2>
        </div>
        <div className="flex justify-between items-center mb-8">
          <div className="flex">
            <img className="w-7 h-7 mr-3" src={flagImg} alt="" />
            <p className="text-[#13131380]">{player.player_country}</p>
          </div>
          <button className="btn text-[#131313] text-sm rounded-md">
            {player.playing_role}
          </button>
        </div>
        <div className="flex items-center font-bold justify-between mb-4">
          <h3>Rating</h3>
          <span>{player.rating}</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold">{player.bating_style}</h3>
          <span>{player.bowling_style}</span>
        </div>
        <div className="flex items-center justify-between">
          <h3 className="font-bold">Price: ${player.price}</h3>
          <button
            onClick={() => handleIsSelected(player)}
            disabled={isSelected}
            className="btn text-[#131313] text-sm rounded-md"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
