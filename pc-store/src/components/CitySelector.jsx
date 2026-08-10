import React from "react";
import { cities } from "../data/cities";
import "../styles/citySelector.css";

function CitySelector({ value, onChange }) {
  const selectedCity = cities.find((city) => city.name === value);

  return (
    <div className="city-selector">
      <label htmlFor="city">📍 مدينتك</label>

      <select
        id="city"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">اختر مدينتك</option>

        {cities.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>

      {selectedCity && (
        <div className="city-info">
          {selectedCity.type === "local" ? (
            <p>✅ أنت ضمن نطاق الاستلام المحلي</p>
          ) : (
            <p>🚚 تضاف رسوم النقل: {selectedCity.shipping} ريال</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CitySelector;