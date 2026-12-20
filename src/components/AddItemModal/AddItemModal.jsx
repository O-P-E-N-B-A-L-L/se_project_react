import useForm from "../../hooks/useForm.jsx";
import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";

export default function AddItemModal({ isOpen, onAddItem, onClose }) {
  const { values, formErrors, formHasErrors, handleChange, resetForm } =
    useForm({
      name: "",
      imageUrl: "",
      weatherType: "",
    });

  function handleSubmit(evt) {
    evt.preventDefault();
    onAddItem(values);
    resetForm();
  }

  return (
    <ModalWithForm
      title="New garment"
      name="add-garment"
      buttonText="Add garment"
      isOpen={isOpen}
      formHasErrors={formHasErrors}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <label
        htmlFor="name"
        className={`modal__label${formErrors.name ? " modal__label--error" : ""}`}
      >
        Name*{" "}
        <span id="card-name-input-error" className="modal__input-error-message">
          {formErrors.name}
        </span>
        <input
          type="text"
          className={`modal__input${formErrors.name ? " modal__input--error" : ""}`}
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
      </label>
      <label
        htmlFor="imageUrl"
        className={`modal__label${formErrors.imageUrl ? " modal__label--error" : ""}`}
      >
        Image*{" "}
        <span id="card-url-input-error" className="modal__input-error-message">
          {formErrors.imageUrl}
        </span>
        <input
          type="url"
          className={`modal__input${formErrors.imageUrl ? " modal__input--error" : ""}`}
          id="imageUrl"
          name="imageUrl"
          value={values.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          required
        />
      </label>
      <fieldset className="modal__radio-buttons">
        <legend className="modal__legend">Select the weather type:</legend>
        <label htmlFor="hot" className="modal__label modal__label--type-radio">
          <input
            type="radio"
            className="modal__radio-input"
            id="hot"
            name="weatherType"
            value="hot"
            onChange={handleChange}
            required
            checked={values.weatherType === "hot"}
          />{" "}
          Hot
        </label>
        <label htmlFor="warm" className="modal__label modal__label--type-radio">
          <input
            type="radio"
            className="modal__radio-input"
            id="warm"
            name="weatherType"
            value="warm"
            onChange={handleChange}
            required
            checked={values.weatherType === "warm"}
          />{" "}
          Warm
        </label>
        <label htmlFor="cold" className="modal__label modal__label--type-radio">
          <input
            type="radio"
            className="modal__radio-input"
            id="cold"
            name="weatherType"
            value="cold"
            onChange={handleChange}
            required
            checked={values.weatherType === "cold"}
          />{" "}
          Cold
        </label>
      </fieldset>
    </ModalWithForm>
  );
}
