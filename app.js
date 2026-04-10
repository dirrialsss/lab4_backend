const express = require('express');
const hbs = require('hbs');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;
const API_KEY = '8884559f42fed5df9d4c111c5796a6fc';  

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views/partials'));
app.use(express.static(path.join(__dirname, 'public')));

async function getWeather(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}&lang=ua`;
        const response = await axios.get(url);
        return {
            city: response.data.name,
            temperature: Math.round(response.data.main.temp),
            feels_like: Math.round(response.data.main.feels_like),
            humidity: response.data.main.humidity,
            pressure: response.data.main.pressure,
            wind_speed: response.data.wind.speed,
            description: response.data.weather[0].description,
            icon: response.data.weather[0].icon,
            country: response.data.sys.country
        };
    } catch (error) {
        return null;
    }
}

app.get('/', (req, res) => {
    res.redirect('/weather/Kyiv');
});

app.get('/weather/', async (req, res) => {
    const weatherData = await getWeather('Kyiv');  
    if (weatherData) {
        res.render('weather', { weather: weatherData, title: 'Моє місто' });
    } else {
        res.send('Помилка');
    }
});

app.get('/weather/:city', async (req, res) => {
    const weatherData = await getWeather(req.params.city);
    if (weatherData) {
        res.render('weather', { weather: weatherData, title: weatherData.city });
    } else {
        res.send('Місто не знайдено');
    }
});

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});