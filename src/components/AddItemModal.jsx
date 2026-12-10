import useForm from "../hooks/useForm.js";
import ModalWithForm from "./ModalWithForm";
import { validate } from "../utils/auth.js";
import { checkRes } from "../utils/functions.js";

export default function AddItemModal({ closeActiveModal, onAddGarment }) {
  const defaultValues = { name: "", imageUrl: "", weather: "" };
  const { values, handleChange, handleReset } = useForm(defaultValues);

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
    >
      <label htmlFor="name-input" className="modal__label">
        Name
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

      <label htmlFor="imageURL" className="modal__label">
        Image
      </label>
      <input
        type="url"
        className="modal__input"
        name="imageUrl"
        id="imageURL"
        placeholder="Image URL"
        value={values.imageUrl}
        onChange={handleChange}
      />

      <fieldset className="modal__fieldset modal__fieldset_type-radio-buttons">
        <legend className="modal__legend">Select the weather type:</legend>
        <div className="modal__fieldset-wrapper">
          <input
            type="radio"
            className="modal__radio-input"
            value="hot"
            id="hot"
            name="weather"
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
