import React from 'react';

// Компонент приймає об'єкт 'forecast' (одна картка з weatherData)
function WeatherCard({ forecast }) {
  // Комбінуємо базовий клас і клас іконки з даних
  const iconClassName = `wi ${forecast.icon}`;

  return (
    // Використовуємо властивість 'className' для стилізації, взятої з даних
    <li className={forecast.className}>
      <h4>{forecast.city}</h4>
      <div className="forecast">
        <span>{forecast.temp}</span>
        {/* В React використовуємо 'className' замість 'class' */}
        <i className={iconClassName}></i> 
      </div>
    </li>
  );
}

export default WeatherCard;