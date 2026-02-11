"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CloudSun, Sun, Cloud, CloudRain, MapPin } from "lucide-react"

interface WeatherForecastProps {
    t: any
}

export const WeatherForecast: React.FC<WeatherForecastProps> = ({ t }) => {
    const [location, setLocation] = useState<{ lat: number; long: number } | null>(null)
    const [locationName, setLocationName] = useState<string>("Detecting location...")
    const [loading, setLoading] = useState(false)
    const [currentDate, setCurrentDate] = useState<string>("")
    const [weatherData, setWeatherData] = useState<any>(null)
    const [forecastDays, setForecastDays] = useState<any[]>([])

    // WMO Weather interpretation codes (WW)
    const getWeatherIcon = (code: number) => {
        if (code === 0 || code === 1) return { icon: Sun, status: 'Sunny', color: 'text-yellow-500' }
        if (code === 2) return { icon: CloudSun, status: 'Partly Cloudy', color: 'text-yellow-500' }
        if (code === 3) return { icon: Cloud, status: 'Cloudy', color: 'text-gray-500' }
        if (code >= 45 && code <= 48) return { icon: Cloud, status: 'Foggy', color: 'text-gray-400' }
        if (code >= 51 && code <= 67) return { icon: CloudRain, status: 'Rain', color: 'text-blue-500' }
        if (code >= 71 && code <= 77) return { icon: CloudRain, status: 'Snow', color: 'text-blue-300' }
        if (code >= 80 && code <= 82) return { icon: CloudRain, status: 'Heavy Rain', color: 'text-blue-600' }
        if (code >= 95 && code <= 99) return { icon: CloudRain, status: 'Thunderstorm', color: 'text-purple-500' }
        return { icon: CloudSun, status: 'Unknown', color: 'text-gray-500' }
    }

    const fetchWeatherData = async (lat: number, long: number) => {
        try {
            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
            )
            const data = await response.json()

            // Process Current Weather
            const current = data.current
            const currentInfo = getWeatherIcon(current.weather_code)

            setWeatherData({
                temp: Math.round(current.temperature_2m),
                humidity: current.relative_humidity_2m,
                wind: current.wind_speed_10m,
                rainChance: current.precipitation, // Using precipitation as a proxy for chance/amount
                status: currentInfo.status,
                icon: currentInfo.icon
            })

            // Process Forecast
            const daily = data.daily
            const nextDays = daily.time.slice(1, 6).map((time: string, index: number) => {
                const date = new Date(time)
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
                const code = daily.weather_code[index + 1]
                const info = getWeatherIcon(code)
                const maxTemp = Math.round(daily.temperature_2m_max[index + 1])

                return {
                    day: dayName,
                    temp: `${maxTemp}°`,
                    icon: info.icon,
                    status: info.status,
                    color: info.color
                }
            })
            setForecastDays(nextDays)

        } catch (error) {
            console.error("Error fetching weather data:", error)
        }
    }

    useEffect(() => {
        // Set current date
        const now = new Date()
        setCurrentDate(now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))

        if (navigator.geolocation) {
            setLoading(true)
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude
                    const long = position.coords.longitude
                    setLocation({ lat, long })

                    // Fetch location name (Reverse Geocoding)
                    try {
                        const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${long}&localityLanguage=en`)
                        const data = await res.json()
                        const city = data.city || data.locality || data.principalSubdivision || "Unknown Location"
                        const country = data.countryName || ""
                        setLocationName(`${city}, ${country}`)
                    } catch (error) {
                        console.error("Error fetching location name:", error)
                        setLocationName("Your Location")
                    }

                    fetchWeatherData(lat, long)
                    setLoading(false)
                },
                (error) => {
                    console.error("Error getting location:", error)
                    setLocationName("Location unavailable")
                    setLoading(false)
                    // Fallback to default location (e.g., Pune)
                    fetchWeatherData(18.5204, 73.8567)
                }
            )
        } else {
            setLocationName("Geolocation not supported")
            // Fallback
            fetchWeatherData(18.5204, 73.8567)
        }
    }, [])

    return (
        <div className="min-h-screen bg-blue-50">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-serif font-bold text-forest-green mb-2">{t.weatherForecastTitle}</h1>
                        <p className="text-xl text-gray-600">{t.weatherForecastDescription}</p>
                    </div>
                    <div className="flex items-center text-gray-600 bg-white px-4 py-2 rounded-full shadow-sm">
                        <MapPin className="h-4 w-4 mr-2 text-forest-green" />
                        {loading ? "Locating..." : locationName}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-8">
                    <Card className="lg:col-span-2 bg-gradient-to-br from-blue-400 to-blue-600 text-white border-none">
                        <CardContent className="p-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-3xl font-bold mb-2">Today</h2>
                                    <p className="text-blue-100 text-lg">{currentDate}</p>
                                    <div className="mt-8">
                                        <span className="text-7xl font-bold">{weatherData ? weatherData.temp : '--'}°</span>
                                        <span className="text-2xl text-blue-100 ml-2">{weatherData ? weatherData.status : 'Loading...'}</span>
                                    </div>
                                </div>
                                {weatherData && <weatherData.icon className="h-32 w-32 text-yellow-300 animate-pulse" />}
                            </div>
                            <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-white/20">
                                <div>
                                    <p className="text-blue-100 mb-1">Humidity</p>
                                    <p className="text-2xl font-semibold">{weatherData ? `${weatherData.humidity}%` : '--'}</p>
                                </div>
                                <div>
                                    <p className="text-blue-100 mb-1">Wind</p>
                                    <p className="text-2xl font-semibold">{weatherData ? `${weatherData.wind} km/h` : '--'}</p>
                                </div>
                                <div>
                                    <p className="text-blue-100 mb-1">Precipitation</p>
                                    <p className="text-2xl font-semibold">{weatherData ? `${weatherData.rainChance} mm` : '--'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>{t.sevenDayForecast}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {forecastDays.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <span className="font-medium w-12">{item.day}</span>
                                        <div className="flex items-center flex-1 px-4">
                                            <item.icon className={`h-5 w-5 mr-3 ${item.color}`} />
                                            <span className="text-sm text-gray-500">{item.status}</span>
                                        </div>
                                        <span className="font-bold">{item.temp}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
