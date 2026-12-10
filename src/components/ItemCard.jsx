import { useContext } from "react";
import "../blocks/itemCard.css";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";

export default function ItemCard({ item, onCardClick, onCardLike }) {
  const { isLoggedIn, userData } = useContext(CurrentUserContext);
  const isLiked = (item.likes ?? []).some((id) => id === userData._id);

  const showCard = () => {
    onCardClick(item);
  };

  const onLikeClick = () => {
    onCardLike({ _id: item._id, isLiked });
  };

  const imageUrl = item.imageUrl;

  return (
    <li className="itemCard">
      <h1 className="itemCard__container">
        <div className="itemCard__container_name">{item.name}</div>
        {isLoggedIn && (
          <button
            type="button"
            className={`itemCard__container_btn-like ${
              isLiked ? "itemCard__container_btn-like_selected" : ""
            }`}
            onClick={onLikeClick}
            aria-label={isLiked ? "Unlike" : "Like"}
          ></button>
        )}
      </h1>
      <img
        onClick={showCard}
        className="itemCard__image"
        src={imageUrl}
        alt={item.name}
      />
    </li>
  );
}
