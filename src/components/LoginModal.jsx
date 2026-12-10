import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";
import { authorize } from "../utils/auth.js";
import CurrentUserContext from "../contexts/CurrentUserContext.jsx";
import { useContext } from "react";
// import { useNavigate } from "react-router-dom";

export default function LoginModal({
  closeActiveModal,
  handleSignupClick,
  handleLogin,
}) {
  const defaultValues = { email: "", password: "" };
  const { values, handleChange, handleReset } = useForm(defaultValues);
  // const navigate = useNavigate();
  const { isLoggedIn, setLoggedInStatus } = useContext(CurrentUserContext);

  const handleFormSubmit = (evt) => {
    evt.preventDefault();

    if (!values.email || !values.password) {
      return;
    }
    handleLogin(values)
      .then((res) => {
        handleReset(defaultValues);
        closeActiveModal();
      })
      .catch(console.error());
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
    </ModalWithForm>
  );
}
