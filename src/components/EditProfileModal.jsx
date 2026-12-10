import { useContext } from "react";
import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";

export default function EditProfileModal({ closeActiveModal, onUpdateUser }) {
  const { userData } = useContext(CurrentUserContext);
  const { values, errors, handleChange, isValid } = useForm(
    {
      name: userData.name || "",
      avatar: userData.avatar || "",
    },
    Boolean(userData.name && userData.avatar),
  );

  const handleFormSubmit = (evt) => {
    evt.preventDefault();
    onUpdateUser(values)
      .then(() => closeActiveModal())
      .catch((err) => console.error("Failed to update profile: ", err));
  };

  return (
    <ModalWithForm
      closeActiveModal={closeActiveModal}
      buttonText="Save changes"
      title="Change profile data"
      name="edit-profile"
      handleFormSubmit={handleFormSubmit}
      isValid={isValid}
    >
      <label htmlFor="edit-name-input" className="modal__label">
        Name*
        <span className="modal__error">{errors.name}</span>
      </label>
      <input
        type="text"
        className="modal__input"
        id="edit-name-input"
        name="name"
        required
        minLength="2"
        maxLength="30"
        placeholder="Name"
        value={values.name}
        onChange={handleChange}
      />
      <label htmlFor="edit-avatar-input" className="modal__label">
        Avatar URL*
        <span className="modal__error">{errors.avatar}</span>
      </label>
      <input
        type="url"
        className="modal__input"
        id="edit-avatar-input"
        name="avatar"
        required
        placeholder="Avatar URL"
        value={values.avatar}
        onChange={handleChange}
      />
    </ModalWithForm>
  );
}
