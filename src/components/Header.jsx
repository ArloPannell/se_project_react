import { Link, useNavigate } from "react-router-dom";
import ToggleSwitch from "./ToggleSwitch";
import "../blocks/header.css";
import { getDate, getImage } from "../utils/functions.js";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";
import { useContext } from "react";
import { ROUTES } from "../utils/constants.js";

export default function Header({ handleAddGarment, weatherData }) {
  const { isLoggedIn, userData } = useContext(CurrentUserContext);
  const navigate = useNavigate();
  const handleLoginClick = () => navigate("/signin");
  const userName = userData.name;

  const handleAddGarmetClick = () => {
    handleAddGarment();
  };

  const handleRegisterClick = () => navigate("/signup");

  const handleUsernameClick = () => {
    navigate(ROUTES.profile);
  };

  return (
    <header className="header">
      <Link to="/">
        <img
          className="header__logo"
          alt="Header Logo"
          src={getImage("headerLogo")}
        />
      </Link>
      <p className="header__date-location">
        {getDate()}, {weatherData.location}
      </p>
      <ToggleSwitch />
      <button
        className={
          !isLoggedIn ? "header__btn-signup" : "header__btn-AddGarment"
        }
        onClick={!isLoggedIn ? handleRegisterClick : handleAddGarmetClick}
      >
        {!isLoggedIn ? "Sign Up" : "+ Add Clothes"}
      </button>

      <div className="header__container">
        <button
          onClick={!isLoggedIn ? handleLoginClick : handleUsernameClick}
          className={!isLoggedIn ? "header__btn-login" : "header__btn-username"}
          type="button"
        >
          {!isLoggedIn ? "Log In" : userName}
        </button>

        {isLoggedIn &&
          (userData.avatar ? (
            <img
              className="header__avatar"
              src={userData.avatar}
              alt="User Avatar"
            />
          ) : (
            <div className="header__avatar header__avatar_placeholder">
              {userData.name?.charAt(0).toUpperCase()}
            </div>
          ))}
      </div>
    </header>
  );
}
