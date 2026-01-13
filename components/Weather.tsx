import Image from "next/image";
import React from "react";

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
};

// type WeatherProps = {
//   data: WeatherData;
// };

const Weather = ({ data }: { data: WeatherData }) => {
  return (
    <div className="relative flex flex-col justify-between max-w-[500px] w-full h-[90vh m-auto p-4 text-gray-300 z-10">
      <div className="relative flex justify-between pt-12">
        <div className="flex flex-col items-center">
          <Image
            alt="Country Image"
            src="/Back.jpg"
            width={100}
            height={100}
          ></Image>
          <p></p>
        </div>
        <p className="text-9xl">{data.main?.temp.toFixed(0)}&#176;</p>
      </div>
      <div>
        <div className="bg-black/50 relative p-8 rounded-md">
          <p className="text-2xl text-center pb-6">Weather in {data.name}</p>
          <div className="flex justify-between text-center">
            <div>
              <p className="font-bold text-2xl">
                {data.main?.feels_like.toFixed(0)}&#176;
              </p>
              <p className="text-xl">Feels Like</p>
            </div>
            <div>
              <p className="font-bold text-2xl">{data.main?.humidity}</p>
              <p className="text-xl">Hmidity</p>
            </div>
            <div>
              <p className="font-bold text-2xl">
                {data.wind.speed.toFixed(0)}MPH
              </p>
              <p className="text-xl">Winds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
