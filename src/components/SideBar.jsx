import { getImage } from "../utils/functions.js";
import "../blocks/sideBar.css";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";
import { useContext } from "react";

export default function SideBar({ onLogoutClick, onEditProfileClick }) {
  const { userData } = useContext(CurrentUserContext);
  const initial = userData.name ? userData.name.charAt(0).toUpperCase() : "";
  return (
    <div className="sidebar">
      <div className="sidebar__profile">
        {userData.avatar ? (
          <img
            className="sidebar__profile_avatar"
            src={userData.avatar}
            alt="User Avatar"
          />
        ) : (
          <div className="sidebar__profile_avatar sidebar__profile_avatar-placeholder">
            {initial}
          </div>
        )}

        <div className="sidebar__profile_user-name">{userData.name}</div>
      </div>
      <button
        className="sidebar__btn sidebar__btn-change"
        onClick={onEditProfileClick}
      >
        Change profile data
      </button>
      <button
        className="sidebar__btn sidebar__btn-logout"
        onClick={onLogoutClick}
      >
        Log out
      </button>
    </div>
  );
}
