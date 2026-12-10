import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";
import { useNavigate } from "react-router-dom";

export default function RegisterModal({
  closeActiveModal,
  handleLoginClick,
  handleRegistration,
}) {
  const defaultValues = { name: "", avatar: "", email: "", password: "" };
  const { values, handleChange, handleReset } = useForm(defaultValues);
  const navigate = useNavigate();

  const handleFormSubmit = (evt) => {
    evt.preventDefault();
    handleRegistration(values)
      .then(() => {
        handleReset(defaultValues);
        closeActiveModal();
        navigate("/");
      })
      .catch(console.error);
  };

  const handleOptionalButton = (evt) => {
    evt.preventDefault();
    handleReset(defaultValues);
    closeActiveModal();
    handleLoginClick();
  };

  return (
    <ModalWithForm
      closeActiveModal={closeActiveModal}
      buttonText="Sign Up"
      secondButtonText="or Log In"
      title="Sign Up"
      name="register"
      handleFormSubmit={handleFormSubmit}
      handleOptionalButton={handleOptionalButton}
    >
      <label htmlFor="email-input" className="modal__label">
        Email*
      </label>
      <input
        type="email"
        className="modal__input"
        id="email-input"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
      />
      <label htmlFor="password-input" className="modal__label">
        Password*
      </label>
      <input
        type="password"
        className="modal__input"
        id="password-input"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      />
      <label htmlFor="name-input" className="modal__label">
        Name*
      </label>
      <input
        type="text"
        className="modal__input"
        id="name-input"
        name="name"
        placeholder="Name"
        value={values.name}
        onChange={handleChange}
      />
      <label htmlFor="avatar-input" className="modal__label">
        Avatar URL*
      </label>
      <input
        type="url"
        className="modal__input"
        id="avatar-input"
        name="avatar"
        placeholder="Avatar URL"
        value={values.avatar}
        onChange={handleChange}
      />
    </ModalWithForm>
  );
}
