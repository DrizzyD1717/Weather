import Image from "next/image";
import { Wind, Droplets, Thermometer } from "lucide-react";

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

const Weathercomp = ({ data }: { data: WeatherData }) => {
  return (
    <div className="flex justify-center items-center min-h-screen px-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-6 text-white">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">{data.name}</h2>
            <p className="text-sm text-white/70">Current Weather</p>
          </div>

          <Image
            src={`https://openweathermap.org/img/wn/${data.weather?.[0].icon}@2x.png`}
            alt="Weather icon"
            width={48}
            height={48}
            className="opacity-80"
          />
        </div>

        {/* Temperature */}
        <div className="flex justify-center my-10">
          <p className="text-8xl font-bold tracking-tight">
            {data.main?.temp.toFixed(0)}
            <span className="text-4xl align-top">°</span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center gap-1">
            <Thermometer className="w-6 h-6 text-white/80" />
            <p className="text-lg font-semibold">
              {data.main?.feels_like.toFixed(0)}°
            </p>
            <span className="text-xs text-white/60">Feels like</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Droplets className="w-6 h-6 text-white/80" />
            <p className="text-lg font-semibold">{data.main?.humidity}%</p>
            <span className="text-xs text-white/60">Humidity</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Wind className="w-6 h-6 text-white/80" />
            <p className="text-lg font-semibold">
              {data.wind.speed.toFixed(0)} MPH
            </p>
            <span className="text-xs text-white/60">Wind</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weathercomp;
