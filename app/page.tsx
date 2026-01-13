"use client";

import Spinner from "@/components/Spinner";
import Weather from "@/components/Weather";
import Weathercomp from "@/components/Weathercomp";
import axios from "axios";
import Image from "next/image";
import { useState } from "react";
import { BsSearch } from "react-icons/bs";

type WeatherData = {
  name?: string;
  wind: {
    speed: number;
  };
  main?: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather?: [
    {
      icon: string;
    }
  ];
};

export default function Home() {
  const [city, setCity] = useState<string>();
  const [weather, setWeather] = useState<WeatherData>({});
  const [loading, setLoading] = useState<boolean>(false);

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${process.env.NEXT_PUBLIC_WEATHER_KEY}`;

  const fetchWeather = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setLoading(true);

    axios.get(url).then((response) => {
      setWeather(response.data);
      console.log(response.data);
    });
    setCity("");
    setLoading(false);
  };

  return (
    <div className="max-h-screen overflow-hidden relative">
      <h1 className="text-center">Beginning Of App</h1>
      <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/40 z-1"></div>

      {/* Background Image */}
      <Image
        src="/Back.jpg"
        alt="Backdrop"
        layout="fill"
        className="object-cover"
      ></Image>

      {/* Search */}
      <div className="relative flex justify-between items-center max-w-[500px] w-full m-auto text-white z-10">
        <form
          onSubmit={fetchWeather}
          className="flex justify-between items-center w-full m-auto p-3 bg-transparent border border-gray-300 text-white rounded-2xl"
        >
          <div>
            <input
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent border-none text-white focus:outline-none text-2xl"
              type="text"
              placeholder="search City"
            />
          </div>
          <button onClick={fetchWeather}>
            <BsSearch size={20}></BsSearch>
          </button>
        </form>
      </div>

      {loading ? (
        <Spinner></Spinner>
      ) : (
        <>{weather.main && <Weathercomp data={weather}></Weathercomp>}</>
      )}
    </div>
  );
}
