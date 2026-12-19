import { useContext } from "react";

import CurrentTempUnitContext from "../../contexts/CurrentTempUnitContext.jsx";
import "./ToggleSwitch.css";

export default function ToggleSwitch() {
  const { handleToggleSwitchChange } = useContext(CurrentTempUnitContext);

  return (
    <label className="toggle-switch">
      <input
        onChange={handleToggleSwitchChange}
        type="checkbox"
        className="toggle-switch__checkbox"
      />
      <div className="toggle-switch__content">
        <span className="toggle-switch__slider" />
        <span className={"toggle-switch__text toggle-switch__text_F"}>F</span>
        <span className={"toggle-switch__text toggle-switch__text_C"}>C</span>
      </div>
    </label>
  );
}
