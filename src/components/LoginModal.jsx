import { useState } from "react";
import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";

export default function LoginModal({
  closeActiveModal,
  handleSignupClick,
  handleLogin,
}) {
  const defaultValues = { email: "", password: "" };
  const { values, errors, handleChange, handleReset, isValid } =
    useForm(defaultValues);
  const [loginError, setLoginError] = useState("");

  const handleInputChange = (evt) => {
    setLoginError("");
    handleChange(evt);
  };

  const handleFormSubmit = (evt) => {
    evt.preventDefault();

    if (!values.email || !values.password) {
      return;
    }
    handleLogin(values)
      .then(() => {
        handleReset(defaultValues);
        closeActiveModal();
      })
      .catch((err) => {
        console.error("Login failed: ", err);
        setLoginError("Email or password incorrect");
      });
  };

  const handleOptionalButton = (evt) => {
    evt.preventDefault();
    handleReset(defaultValues);
    closeActiveModal();
    handleSignupClick();
  };

  return (
    <ModalWithForm
      closeActiveModal={closeActiveModal}
      buttonText="Log In"
      secondButtonText="or Sign Up"
      title="Log In"
      name="login"
      handleFormSubmit={handleFormSubmit}
      isValid={isValid}
      formError={loginError}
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
        placeholder="Password"
        value={values.password}
        onChange={handleInputChange}
      />
    </ModalWithForm>
  );
}
