import SideBar from "./SideBar";
import ClothesSection from "./ClothesSection";
import "../blocks/profile.css";

export default function Profile({
  clothingItems,
  onCardClick,
  onCardLike,
  onAddClick,
  onLogoutClick,
  onEditProfileClick,
}) {
  return (
    <div className="profile">
      <SideBar
        onLogoutClick={onLogoutClick}
        onEditProfileClick={onEditProfileClick}
      />
      <ClothesSection
        clothingItems={clothingItems}
        onCardClick={onCardClick}
        onCardLike={onCardLike}
        onAddClick={onAddClick}
      />
    </div>
  );
}
