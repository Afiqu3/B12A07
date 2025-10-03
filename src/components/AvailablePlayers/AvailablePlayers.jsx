import React, { use } from "react";
import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({ playersPromise, availableBalance, setAvailableBalance, purchasedPlayers, setPurchasedPlayers }) => {
  const playerData = use(playersPromise);
  return (
    <div className="max-w-7xl mx-auto mt-3 grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-4">
      {playerData.map((player, idx) => <PlayerCard key={idx} setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>)}
    </div>
  );
};

export default AvailablePlayers;
