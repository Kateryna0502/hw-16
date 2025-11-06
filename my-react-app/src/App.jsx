import React from 'react';
import WeatherCard from './components/WeatherCard';
import weatherData from './data/weatherData'; // Імпортуємо підготовлені дані

function App() {
  return (
    <div className="container">
      <h1>
        CSS Weather Forecast
        <i className="wi wi-sunset"></i>
      </h1>
      
      {/* Використовуємо .map() для динамічного рендерингу. 
        Це ключовий принцип React: повторювані елементи генеруються з масиву.
      */}
      <ul>
        {weatherData.map((forecastItem, index) => (
          <WeatherCard 
            key={index} // 'key' обов'язковий для елементів списку в React
            forecast={forecastItem} // Передаємо об'єкт даних як пропс
          />
        ))}
      </ul>
      
      <p>
        Have a nice day and don't forget umbrella if you are in New Delhi now!
      </p>
    </div>
  );
}

export default App;
