import { useContext } from "react";

import CurrentTempUnitContext from "../../contexts/CurrentTempUnitContext.jsx";
import { weatherOptions } from "../../utils/constants.js";
import "./WeatherCard.css";

function WeatherCard({ weatherData }) {
  const { currentTempUnit } = useContext(CurrentTempUnitContext);
  const timeOfDay = weatherData.isDay ? "day" : "night";
  let weatherOption;

  if (weatherOptions[timeOfDay][weatherData.condition] === undefined) {
    weatherOption = weatherOptions[timeOfDay]["default"];
  } else {
    weatherOption = weatherOptions[timeOfDay][weatherData.condition];
  }

  return (
    <section className="weather-card">
      <p className="weather-card__temperature">
        {weatherData.temp[currentTempUnit]}
        &deg;{currentTempUnit}
      </p>
      <img
        src={weatherOption.url}
        alt={`Card showing ${timeOfDay}time${weatherOption.condition} skies`}
        className="weather-card__image"
      />
    </section>
  );
}

export default WeatherCard;
