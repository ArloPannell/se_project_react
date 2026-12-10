import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";
import { validate } from "../utils/auth.js";
import { checkRes } from "../utils/functions.js";

export default function AddItemModal({ closeActiveModal, onAddGarment }) {
  const defaultValues = { name: "", imageUrl: "", weather: "" };
  const { values, errors, handleChange, handleReset, isValid } =
    useForm(defaultValues);

  const handleFormSubmit = (evt) => {
    const token = localStorage.getItem("jwt");
    console.log("token", token);
    evt.preventDefault();

    if (!values.name || !values.imageUrl || !values.weather) {
      console.error("All fields are required");
      return;
    }

    validate(token)
      .then((res) => {
        const garmentPayload = {
          name: values.name,
          imageUrl: values.imageUrl,
          weather: values.weather,
        };
        onAddGarment(token, garmentPayload);
        handleReset(defaultValues);
        closeActiveModal();
        console.log("After Validate");
      })
      .catch((err) => {
        console.error("Validation failed:", err);
      });
  };

  return (
    <ModalWithForm
      closeActiveModal={closeActiveModal}
      buttonText="Add garment"
      secondButtonText=""
      title="New garment"
      name="newgarment"
      handleFormSubmit={handleFormSubmit}
      isValid={isValid}
    >
      <label htmlFor="name-input" className="modal__label">
        Name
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

      <label htmlFor="imageURL" className="modal__label">
        Image
        <span className="modal__error">{errors.imageUrl}</span>
      </label>
      <input
        type="url"
        className="modal__input"
        name="imageUrl"
        required
        id="imageURL"
        placeholder="Image URL"
        value={values.imageUrl}
        onChange={handleChange}
      />

      <fieldset className="modal__fieldset modal__fieldset_type-radio-buttons">
        <legend className="modal__legend">
          Select the weather type:
          <span className="modal__error">{errors.weather}</span>
        </legend>
        <div className="modal__fieldset-wrapper">
          <input
            type="radio"
            className="modal__radio-input"
            value="hot"
            id="hot"
            name="weather"
            required
            checked={values.weather === "hot"}
            onChange={handleChange}
          />
          <label
            htmlFor="hot"
            className="modal__label modal__label_type-fieldset"
          >
            Hot
          </label>
        </div>
        <div className="modal__fieldset-wrapper">
          <input
            type="radio"
            className="modal__radio-input"
            value="warm"
            id="warm"
            name="weather"
            required
            checked={values.weather === "warm"}
            onChange={handleChange}
          />
          <label
            htmlFor="warm"
            className="modal__label modal__label_type-fieldset"
          >
            Warm
          </label>
        </div>
        <div className="modal__fieldset-wrapper">
          <input
            type="radio"
            className="modal__radio-input"
            value="cold"
            id="cold"
            name="weather"
            required
            checked={values.weather === "cold"}
            onChange={handleChange}
          />
          <label
            htmlFor="cold"
            className="modal__label modal__label_type-fieldset"
          >
            Cold
          </label>
        </div>
      </fieldset>
    </ModalWithForm>
  );
}
