import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Banner from "./components/Banner/Banner";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import AvailableSelected from "./components/AvailableSelected/AvailableSelected";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
}
const playersPromise = fetchPlayers();

function App() {
  const [toggleBtn, setToggleBtn] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(6000000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  const handleToggleBtn = (value) => {
    // console.log(value);
    setToggleBtn(value);
  };
  const removePlayer = (p) => {
    const filterPlayer = purchasedPlayers.filter((ply) => ply.player_name !== p.player_name);
    setPurchasedPlayers(filterPlayer);
    setAvailableBalance(availableBalance + parseInt(p.price.split("USD").join("").split(",").join("")));
  }
  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <Banner></Banner>
      <AvailableSelected purchasedPlayers={purchasedPlayers} toggleBtn={toggleBtn} handleToggleBtn={handleToggleBtn}></AvailableSelected>
      {
        toggleBtn ? <Suspense fallback={<div className="max-w-7xl mx-auto"><span className="loading loading-infinity loading-xl"></span></div>}>
        <AvailablePlayers setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise}></AvailablePlayers>
      </Suspense> : <SelectedPlayers handleToggleBtn={handleToggleBtn} removePlayer={removePlayer} purchasedPlayers={purchasedPlayers}></SelectedPlayers>
      }
      <ToastContainer />
    </>
  );
}

export default App;
