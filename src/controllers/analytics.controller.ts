import { Request, Response } from "express";
import { dbPool } from "../db";

const fetchWeather = async (city: string) => {
    const temp = Math.floor(Math.random() * 40);
    return {
        city,
        temperature: temp,
        min: temp - 2,
        max: temp + 2,
        timestamp: new Date()
    };
};

export const analyzeCities = async (req: Request, res: Response) => {
    try {
        const { cities } = req.body;

        if (!Array.isArray(cities)) {
            return res.status(400).json({ error: "Invalid cities array" });
        }

        const weatherData = [];

        for (const city of cities) {
            const data = await fetchWeather(city);

            await dbPool.query(
                `INSERT INTO weather_data 
                (city, temperature, min_temperature, max_temperature, timestamp) 
                VALUES ($1, $2, $3, $4, $5)`,
                [data.city, data.temperature, data.min, data.max, data.timestamp]
            );

            weatherData.push(data);
        }

        const temps = weatherData.map(w => w.temperature);

        const average = temps.reduce((a, b) => a + b, 0) / temps.length;

        const highest = weatherData.reduce((a, b) =>
            a.temperature > b.temperature ? a : b
        );

        const lowest = weatherData.reduce((a, b) =>
            a.temperature < b.temperature ? a : b
        );

        const hotCities = weatherData
            .filter(w => w.temperature > 35)
            .map(w => w.city);

        res.json({
            averageTemperature: average,
            highestTemperature: highest,
            lowestTemperature: lowest,
            hotCities,
            data: weatherData
        });

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
};

export const getCityAnalytics = async (req: Request, res: Response) => {
    try {
        const { name } = req.params;

        const data = await fetchWeather(name);

        const warning = data.temperature > 35 ? "Heatwave warning!" : null;

        res.json({
            city: data.city,
            temperature: data.temperature,
            min: data.min,
            max: data.max,
            timestamp: data.timestamp,
            forecast: [
                { day: 1, temperature: data.temperature + 1 },
                { day: 2, temperature: data.temperature - 1 },
                { day: 3, temperature: data.temperature + 2 },
                { day: 4, temperature: data.temperature - 2 },
                { day: 5, temperature: data.temperature + 3 }
            ],
            warning
        });

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
};