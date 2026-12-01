
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Box,
  Alert,
  CircularProgress
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const searchWeather = async (cityName) => {
    const searchCity = cityName.trim();

    if (!searchCity) {
      setError("Please enter city name");
      return;
    }

    if (!API_KEY || API_KEY === "YOUR_NEW_API_KEY") {
      setError("Please check your API Key in .env file");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`;

      console.log("Searching:", searchCity);

      const response = await fetch(url);
      const data = await response.json();

      console.log("Weather Data:", data);

      if (!response.ok) {
        throw new Error(data.message || "City not found");
      }

      setWeather(data);
      setCity(data.name);

    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchWeather("Nashik");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    searchWeather(city);
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>

      <Typography variant="h3" align="center" fontWeight="bold" gutterBottom>
        Weather App
      </Typography>

      <Typography align="center" color="text.secondary">
        Check Live Weather Around the World
      </Typography>

      <Box
        component="form"
        onSubmit={handleSearch}
        display="flex"
        gap={2}
        my={4}
      >
        <TextField
          fullWidth
          label="Enter City Name"
          placeholder="Example: Mumbai"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={loading}
        />

        <Button
          variant="contained"
          type="submit"
          disabled={loading}
        >
          <SearchIcon />
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading && (
        <Box textAlign="center" my={3}>
          <CircularProgress />
          <Typography mt={1}>Loading Weather...</Typography>
        </Box>
      )}

      {weather && !loading && (
        <Card sx={{ borderRadius: 4, textAlign: "center", p: 3 }}>
          <CardContent>

            <Typography variant="h5">
              {weather.name}, {weather.sys.country}
            </Typography>

            <WbSunnyIcon
              sx={{ fontSize: 90, color: "#ff9800", my: 2 }}
            />

            <Typography variant="h2" fontWeight="bold">
              {Math.round(weather.main.temp)}°C
            </Typography>

            <Typography variant="h6" color="text.secondary">
              {weather.weather[0].description}
            </Typography>

            <Box display="flex" justifyContent="space-around" mt={4}>

              <Box>
                <WaterDropIcon color="primary" />
                <Typography>Humidity</Typography>
                <Typography fontWeight="bold">
                  {weather.main.humidity}%
                </Typography>
              </Box>

              <Box>
                <AirIcon color="primary" />
                <Typography>Wind Speed</Typography>
                <Typography fontWeight="bold">
                  {(weather.wind.speed * 3.6).toFixed(1)} km/h
                </Typography>
              </Box>

            </Box>
          </CardContent>
        </Card>
      )}

    </Container>
  );
}

export default App;
