import "../blocks/clothesSection.css";
import ItemCard from "./ItemCard";
import CurrentUserContext from "../contexts/CurrentUserContext";
import { useContext } from "react";

export default function ClothesSection({
  clothingItems,
  onCardClick,
  onCardLike,
  onAddClick,
}) {
  const { isLoggedIn, userData } = useContext(CurrentUserContext);
  const userItems = clothingItems.filter((item) => item.owner === userData._id);
  return (
    <div className="clothesSection">
      <div className="clothesSection__header">
        <span className="clothesSection__header_title">Your items</span>
        <button
          type="button"
          className="clothesSection__header_add-btn"
          onClick={onAddClick}
        >
          + Add new
        </button>
      </div>
      <ul className="clothesSection__cards">
        {userItems.map((item) => {
          return (
            <ItemCard
              onCardClick={onCardClick}
              onCardLike={onCardLike}
              key={item._id}
              item={item}
            />
          );
        })}
      </ul>
    </div>
  );
}
