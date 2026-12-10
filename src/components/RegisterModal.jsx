import { useState } from "react";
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
  const [registerError, setRegisterError] = useState("");

  const handleInputChange = (evt) => {
    setRegisterError("");
    handleChange(evt);
  };

  const handleFormSubmit = (evt) => {
    evt.preventDefault();
    handleRegistration(values)
      .then(() => {
        handleReset(defaultValues);
        closeActiveModal();
        navigate("/");
      })
      .catch((err) => {
        console.error("Registration failed: ", err);
        if (err === "Error: 409") {
          setRegisterError(
            "Email already has an account.  Input new email or Log In"
          );
        }
      });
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
      formError={registerError}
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
        onChange={handleInputChange}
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
        onChange={handleInputChange}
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
        onChange={handleInputChange}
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
        onChange={handleInputChange}
      />
    </ModalWithForm>
  );
}
