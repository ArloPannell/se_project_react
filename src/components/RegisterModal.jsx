import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";
import { useNavigate } from "react-router-dom";

export default function RegisterModal({
  closeActiveModal,
  handleLoginClick,
  handleRegistration,
}) {
  const defaultValues = { name: "", avatar: "", email: "", password: "" };
  const { values, errors, handleChange, handleReset, isValid } =
    useForm(defaultValues);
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
      isValid={isValid}
      handleOptionalButton={handleOptionalButton}
    >
      <label htmlFor="email-input" className="modal__label">
        Email*
        <span className="modal__error">{errors.email}</span>
      </label>
      <input
        type="email"
        className="modal__input"
        id="email-input"
        name="email"
        required
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
      />
      <label htmlFor="password-input" className="modal__label">
        Password*
        <span className="modal__error">{errors.password}</span>
      </label>
      <input
        type="password"
        className="modal__input"
        id="password-input"
        name="password"
        required
        minLength="8"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      />
      <label htmlFor="name-input" className="modal__label">
        Name*
        <span className="modal__error">{errors.name}</span>
      </label>
      <input
        type="text"
        className="modal__input"
        id="name-input"
        name="name"
        required
        minLength="2"
        maxLength="30"
        placeholder="Name"
        value={values.name}
        onChange={handleChange}
      />
      <label htmlFor="avatar-input" className="modal__label">
        Avatar URL*
        <span className="modal__error">{errors.avatar}</span>
      </label>
      <input
        type="url"
        className="modal__input"
        id="avatar-input"
        name="avatar"
        required
        placeholder="Avatar URL"
        value={values.avatar}
        onChange={handleChange}
      />
    </ModalWithForm>
  );
}
