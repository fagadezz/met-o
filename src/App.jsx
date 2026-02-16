import "./App.css";
import tof from "./logo.svg";
import photo from "./icon-units.svg";
import soleil from "./bg-today-large.svg";
import nuage from "./icon-storm.webp";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);
  const [input, setInput] = useState("");
  const [cityName, setCityName] = useState("Dakar");

 
  useEffect(() => {
    fetchWeather(14.75, -17.375, "Dakar");
  }, []);

  
  


 
  const fetchWeather = async (lat, lon, name) => {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,precipitation&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
      );

      const result = await res.json();
      setData(result);
      setCityName(name);
    } catch (error) {
      console.error(error);
    }
  };

  async function searchbnt() {
    if (!input) return;

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${input}`
      );

      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("Ville introuvable");
        return;
      }

      const { latitude, longitude, name, country } =
        geoData.results[0];

      fetchWeather(latitude, longitude, `${name}, ${country}`);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <div className="general">
        <div className="top">
          <nav className="nave">
            <img src={tof} alt="" />
          </nav>
          <nav className="nav">
            <img src={photo} alt="" />
            <p>units</p>
          </nav>
        </div>

        <h1>How's the sky looking today?</h1>

        <div className="input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="search for a place "
          />
          <button onClick={searchbnt}>search</button>
        </div>

        {data && (
          <div className="soleil">
            <div className="etoile">
              <div>
                <img className="imgsolei" src={soleil} alt="" />

                <div className="date">
                  <h2 className="temp">
                    {data.current_weather.temperature}°C
                  </h2>

                  <div className="element">
                    <p className="day">
                      {new Date(
                        data.current_weather.time
                      ).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </p>

                    <p className="day">
                      {new Date(
                        data.current_weather.time
                      ).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>

                    <p className="location">{cityName}</p>
                  </div>
                </div>
              </div>

            

              <div className="mileux">
                <div className="fell">
                  <p className="lit">Wind Direction</p>
                  <p className="degrée">
                    {data.current_weather.winddirection}°
                  </p>
                </div>

                <div className="fell">
                  <p className="lit">Humidity</p>
                  <p className="degrée">
                    {data.hourly.relativehumidity_2m[0]}%
                  </p>
                </div>

                <div className="fell">
                  <p className="lit">Wind</p>
                  <p className="degrée">
                    {data.current_weather.windspeed} km/h
                  </p>
                </div>

                <div className="fell">
                  <p className="lit">Precipitation</p>
                  <p className="degrée">
                    {data.hourly.precipitation[0]} mm
                  </p>
                </div>
              </div>

              <h4>dayly forcast</h4>

              <div className="last">
                {data.daily.time.map((day, index) => (
                  <div key={index} className="fin">
                    <p className="lit">
                      {new Date(day).toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </p>

                    <img className="neige" src={nuage} alt="" />

                    <p className="neigee">
                      {data.daily.temperature_2m_max[index]}°C
                    </p>
                  </div>
                ))}
              </div>
            </div>

      

            <div className="degré">
              <div className="selecte">
                <h4>hourly forcast</h4>
              </div>

              {data.hourly.time.slice(0, 7).map((hour, index) => (
                <div key={index} className="card">
                  <nav className="nuagee">
                    <img className="nuage" src={nuage} alt="" />
                    <p>
                      {new Date(hour).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "numeric",
                        hour12: true,
                      })}
                    </p>
                  </nav>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
