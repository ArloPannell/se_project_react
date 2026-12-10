import { useEffect, useState } from "react";
import "../blocks/itemModal.css";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";
import { useContext } from "react";

export default function ItemModal({
  card,
  closeActiveModal,
  onDeleteClick,
  name,
}) {
  const { isLoggedIn, userData } = useContext(CurrentUserContext);
  const isOwn = card.owner === userData._id;
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeActiveModal();
      }
    };
    // Add event listener when the component mounts
    document.addEventListener("keydown", handleEscape);
    // Clean up the event listener when the component unmounts
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleModalContentClick = (event) => {
    event.stopPropagation();
  };

  return (
    <div className="modal" onClick={closeActiveModal}>
      <div
        className={`modal__type modal__type_${name}`}
        onClick={handleModalContentClick}
      >
        <button
          onClick={closeActiveModal}
          className="modal__close-btn modal__close-btn_type-preview-1"
          type="button"
          aria-label="Close Button"
        ></button>
        <img src={card.imageUrl} alt={card.name} className="modal__image" />
        <div className="modal__preview-footer">
          <div className="modal__preview-footer_item-details">
            <h2 className="modal__preview-caption">{card.name}</h2>
            <p className="modal__preview-weather">Weather: {card.weather}</p>
          </div>
          <div className="modal__preview_btn-wrapper">
            {isOwn && (
              <button
                type="button"
                className="modal__preview-footer_delete-btn"
                onClick={onDeleteClick}
              >
                Delete Item
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
