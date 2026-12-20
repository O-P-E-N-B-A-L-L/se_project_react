import { useState } from "react";

export default function useForm(defaultValues) {
  const [values, setValues] = useState(defaultValues);
  const [formErrors, setFormErrors] = useState({
    name: "",
    imageUrl: "",
  });

  const formHasErrors =
    formErrors.name ||
    formErrors.imageUrl ||
    values.name === "" ||
    values.imageUrl === "" ||
    values.weatherType === "";

  function handleChange(evt) {
    const { name, value } = evt.target;
    setValues((values) => ({ ...values, [name]: value }));

    if (name === "name" && value.length < 3) {
      setFormErrors((formErrors) => ({
        ...formErrors,
        name: `(Please enter 3 or more characters)`,
      }));
    } else if (name === "name" && value.length >= 3) {
      setFormErrors((formErrors) => ({
        ...formErrors,
        name: "",
      }));
    }

    if (name === "imageUrl" && !URL.canParse(value)) {
      setFormErrors((formErrors) => ({
        ...formErrors,
        imageUrl: "(This is not a valid image link)",
      }));
    } else if (name === "imageUrl" && URL.canParse(value)) {
      setFormErrors((formErrors) => ({
        ...formErrors,
        imageUrl: "",
      }));
    }
  }

  function resetForm() {
    setValues(defaultValues);

    setFormErrors({
      name: "",
      imageUrl: "",
    });
  }

  return {
    values,
    formErrors,
    formHasErrors,
    handleChange,
    resetForm,
  };
}
