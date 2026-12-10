import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "../blocks/app.css";
import "../vendor/fonts.css";
import "../vendor/normalize.css";
import {
  fetchWeather,
  getLocationFromIP,
  parseWeatherData,
  formatWeatherData,
} from "../utils/functions.js";
import { weatherAPI } from "../utils/weather.js";
import {
  getItems,
  postItem,
  deleteItem,
  addCardLike,
  removeCardLike,
  updateUserProfile,
} from "../utils/api.js";
import {
  defaultClothingItems as itemDefaults,
  ROUTES,
  weatherDefaults,
} from "../utils/constants.js";
import CurrentTemperatureUnitContext from "../contexts/CurrentTemperatureUnitContext.jsx";
import Header from "./Header";
import Main from "./Main";
import Profile from "./Profile";
import Footer from "./Footer";
import AddItemModal from "./AddItemModal.jsx";
import ItemModal from "./ItemModal";
import DeleteItemWarning from "./DeleteItemWarning";
import RegisterModal from "./RegisterModal.jsx";
import LoginModal from "./LoginModal.jsx";
import EditProfileModal from "./EditProfileModal.jsx";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";
import ActiveModalContext from "../contexts/ActiveModalContext.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import { register, authorize, validate } from "../utils/auth.js";
import * as token from "../utils/token.js";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!token.getToken());
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    avatar: "",
  });
  const [clothingItems, setClothingItems] = useState([]);
  const [weatherData, setWeatherData] = useState(weatherDefaults);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const jwt = token.getToken();
    if (!jwt) return;
    validate(jwt)
      .then((user) => {
        setUserData(user);
        setIsLoggedIn(true);
      })
      .catch(() => {
        token.removeToken();
        setIsLoggedIn(false);
      });
  }, []);

  useEffect(() => {
    getItems()
      .then((data) => {
        setClothingItems(data);
      })
      .catch((err) =>
        console.error("Failed to fetch clothing items: ", err),
      );
  }, []);

  useEffect(() => {
    getLocationFromIP()
      .catch((err) => {
        console.error("Could not get location from IP, using default: ", err);
        return weatherAPI;
      })
      .then((coords) => fetchWeather(coords))
      .then((data) => {
        const initData = parseWeatherData(data);
        const finalData = formatWeatherData(initData);
        setWeatherData(finalData);
      })
      .catch((err) => {
        console.error("Failed to fetch weather data: ", err);
      });
  }, []);

  useEffect(() => {
    if (location.pathname === ROUTES.signin) setActiveModal("login");
    else if (location.pathname === ROUTES.signup) setActiveModal("signup");
  }, [location.pathname]);

  const handleRegistration = (frmData) => {
    return register(frmData).then(() =>
      handleLogin({ email: frmData.email, password: frmData.password }),
    );
  };

  // Errors are passed on to the caller (LoginModal / RegisterModal)
  // so the modal can stay open and show a message.
  const handleLogin = (frmData) => {
    return authorize(frmData).then((data) => {
      if (!data.token) {
        return Promise.reject("No token received");
      }
      token.setToken(data.token);
      return validate(data.token).then((user) => {
        setUserData(user);
        setIsLoggedIn(true);
      });
    });
  };

  const handleLogout = () => {
    token.removeToken();
    setIsLoggedIn(false);
    setUserData({ name: "", email: "", avatar: "" });
    navigate("/");
  };

  const handleToggleSwitchChange = () => {
    setCurrentTemperatureUnit(currentTemperatureUnit === "F" ? "C" : "F");
  };

  const handleCardClick = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };

  const handleAddGarment = () => {
    setActiveModal("add");
  };

  const handleDeleteWarning = () => {
    setActiveModal("delete-warning");
  };

  const handleSignupClick = () => navigate(ROUTES.signup);

  const handleLoginClick = () => navigate(ROUTES.signin);

  const closeActiveModal = () => {
    setActiveModal("");
    if (
      location.pathname === ROUTES.signin ||
      location.pathname === ROUTES.signup
    ) {
      navigate("/");
    }
  };

  const addGarment = (token, formData) => {
    postItem(token, formData)
      .then((garmentData) => {
        setClothingItems([garmentData, ...clothingItems]);
        closeActiveModal();
      })
      .catch((err) => {
        console.error("Failed to post new garment: ", err);
      });
  };

  const handleEditProfileClick = () => setActiveModal("edit-profile");

  const handleUpdateUser = (data) => {
    return updateUserProfile(data, token.getToken()).then((user) => {
      setUserData(user);
    });
  };

  const handleCardLike = ({ _id, isLiked }) => {
    const jwt = token.getToken();
    const request = isLiked ? removeCardLike : addCardLike;

    request(_id, jwt)
      .then((updatedCard) => {
        setClothingItems((items) =>
          items.map((item) => (item._id === _id ? updatedCard : item)),
        );
      })
      .catch((err) => {
        console.error("Failed to update like: ", err);
      });
  };

  const deleteGarment = () => {
    deleteItem(selectedCard._id)
      .then(() => {
        setClothingItems((items) =>
          items.filter((item) => item._id !== selectedCard._id),
        );
        closeActiveModal();
      })
      .catch((err) => {
        console.error("Failed to delete garment: ", err);
      });
  };

  return (
    <CurrentUserContext.Provider value={{ isLoggedIn, userData }}>
      <CurrentTemperatureUnitContext.Provider
        value={{ currentTemperatureUnit, handleToggleSwitchChange }}
      >
        <ActiveModalContext.Provider value={{ setActiveModal }}>
          <div className="page">
            <div className="page__content">
              <Header
                handleAddGarment={handleAddGarment}
                weatherData={weatherData}
              />

              <Routes>
                <Route
                  path="/"
                  element={
                    <Main
                      weatherData={weatherData}
                      onCardClick={handleCardClick}
                      onCardLike={handleCardLike}
                      clothingItems={clothingItems}
                    />
                  }
                />
                <Route
                  path="/signin"
                  element={
                    <Main
                      weatherData={weatherData}
                      onCardClick={handleCardClick}
                      onCardLike={handleCardLike}
                      clothingItems={clothingItems}
                    />
                  }
                />
                <Route
                  path="/signup"
                  element={
                    <Main
                      weatherData={weatherData}
                      onCardClick={handleCardClick}
                      onCardLike={handleCardLike}
                      clothingItems={clothingItems}
                    />
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile
                        clothingItems={clothingItems}
                        onCardClick={handleCardClick}
                        onCardLike={handleCardLike}
                        onAddClick={handleAddGarment}
                        onLogoutClick={handleLogout}
                        onEditProfileClick={handleEditProfileClick}
                      />
                    </ProtectedRoute>
                  }
                />
              </Routes>
              <Footer />
            </div>
            {activeModal === "signup" && (
              <RegisterModal
                closeActiveModal={closeActiveModal}
                handleLoginClick={handleLoginClick}
                handleRegistration={handleRegistration}
              />
            )}
            {activeModal === "login" && (
              <LoginModal
                closeActiveModal={closeActiveModal}
                handleSignupClick={handleSignupClick}
                handleLogin={handleLogin}
              />
            )}
            {activeModal === "edit-profile" && (
              <EditProfileModal
                closeActiveModal={closeActiveModal}
                onUpdateUser={handleUpdateUser}
              />
            )}
            {activeModal === "add" && (
              <AddItemModal
                closeActiveModal={closeActiveModal}
                onAddGarment={addGarment}
              />
            )}

            {activeModal === "preview" && (
              <ItemModal
                card={selectedCard}
                closeActiveModal={closeActiveModal}
                onDeleteClick={handleDeleteWarning}
                name="previewGarment"
              />
            )}

            {activeModal === "delete-warning" && (
              <DeleteItemWarning
                card={selectedCard}
                closeActiveModal={closeActiveModal}
                onYesDelete={deleteGarment}
                name="deleteWarning"
              />
            )}
          </div>
        </ActiveModalContext.Provider>
      </CurrentTemperatureUnitContext.Provider>
    </CurrentUserContext.Provider>
  );
}

export default App;
