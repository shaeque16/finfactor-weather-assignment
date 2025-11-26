import { useState, useEffect } from 'react';
import {
  Wind,
  Droplets,
  Eye,
  Gauge,
  MapPin
} from 'lucide-react';

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('New York');
  const [searchInput, setSearchInput] = useState('');

  // convert Kelvin -> Celsius if value looks like Kelvin (big number > 200)
  const toCelsiusIfNeeded = (val) => {
    if (val === undefined || val === null || Number.isNaN(Number(val))) return null;
    const n = Number(val);
    if (n > 200) return n - 273.15; // assume Kelvin
    return n; // already Celsius (or reasonable)
  };

  const formatTemp = (val) => {
    const c = toCelsiusIfNeeded(val);
    if (c === null) return '-';
    return Math.round(c) + '°C';
  };

  const showNumber = (val, suffix = '') => {
    if (val === undefined || val === null || Number.isNaN(Number(val))) return '-';
    return Math.round(Number(val)) + suffix;
  };

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const q = encodeURIComponent(cityName);
      const response = await fetch(`http://localhost:8080/weather?city=${q}`);
      const data = await response.json();
      console.log('raw backend response', response.status, data);

      // unwrap payload if backend returns { data: {...} }
      const payload = data?.data ?? data;

      if (!response.ok) {
        const msg = payload?.message || `Server returned ${response.status}`;
        alert('Failed to fetch weather: ' + msg);
        setWeather(null);
      } else {
        setWeather(payload);
        setCity(cityName);
      }
    } catch (err) {
      console.error('Fetch error', err);
      alert('Failed to fetch weather. See console.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e?.preventDefault();
    const trimmed = searchInput.trim();
    if (trimmed) {
      fetchWeather(trimmed);
      setSearchInput('');
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '-';
    // backend uses seconds -> multiply by 1000
    if (typeof timestamp === 'number') {
      return new Date(timestamp * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    }
    const d = new Date(timestamp);
    if (isNaN(d)) return timestamp;
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-white text-lg">Loading weather…</div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-white max-w-lg text-center">
          <p className="mb-4">No weather data. Try searching a city or check server/network.</p>
          <form onSubmit={handleSearch} className="flex gap-2 justify-center">
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="e.g. London"
              className="px-3 py-2 rounded-md text-slate-900"
            />
            <button type="submit" className="px-4 py-2 rounded-md bg-sky-500 text-white">Search</button>
          </form>
        </div>
      </div>
    );
  }

  // compact centered card layout:
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 md:p-6">
      <div className="flex flex-col items-center justify-center w-full max-w-4xl gap-6 mx-auto">

      <div className="absolute -inset-6 rounded-2xl bg-gradient-to-br from-sky-500/20 via-slate-00/40 to-transparent blur-md z-0" />
        <div className="relative z-10 flex flex-col items-center gap-6"></div>
        {/* Top search row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
          <form onSubmit={handleSearch} className="w-full md:max-w-md">
            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search for a city..."
                className="w-full px-4 py-3 rounded-full bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                onClick={handleSearch}
                className="absolute right-1 top-1 bottom-1 px-5 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors"
                type="submit"
              >
                Search
              </button>
            </div>
          </form>

          <div className="text-slate-300 text-sm flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <div>{weather.name ?? city}{weather.sys?.country ? `, ${weather.sys.country}` : ''}</div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="md:flex md:items-center md:gap-8">
            {/* Left: icon + big temp */}
            <div className="flex-shrink-0 flex items-center gap-4 md:pr-6 md:border-r md:border-white/5">
              {/* weather icon */}
              <div className="w-28 h-28 flex items-center justify-center rounded-xl bg-white/6">
                {weather.weather?.[0]?.icon ? (
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                    alt={weather.weather[0].description || 'weather'}
                    className="w-20 h-20"
                  />
                ) : (
                  <div className="w-12 h-12 bg-white/10 rounded" />
                )}
              </div>

              <div className="text-white">
                <div className="text-5xl font-bold leading-none">{formatTemp(weather.main?.temp)}</div>
                <div className="capitalize text-slate-300 mt-1">{weather.weather?.[0]?.description ?? ''}</div>
                <div className="text-sm text-slate-400 mt-2">Feels like {formatTemp(weather.main?.feels_like)}</div>
              </div>
            </div>

            {/* Right: stats grid */}
            <div className="mt-6 md:mt-0 flex-1">
              <div className="grid grid-cols-2 gap-4">
                <Stat label="High / Low" value={`${formatTemp(weather.main?.temp_max)} / ${formatTemp(weather.main?.temp_min)}`} />
                <Stat label="Humidity" value={showNumber(weather.main?.humidity, '%')} icon={<Droplets className="w-5 h-5 text-white/80" />} />

                <Stat label="Wind" value={showNumber(weather.wind?.speed, ' m/s')} icon={<Wind className="w-5 h-5 text-white/80" />} />
                <Stat label="Pressure" value={showNumber(weather.main?.pressure, ' hPa')} icon={<Gauge className="w-5 h-5 text-white/80" />} />

                <Stat label="Visibility" value={weather.visibility ? (weather.visibility / 1000).toFixed(1) + ' km' : '-'} icon={<Eye className="w-5 h-5 text-white/80" />} />
                <div className="flex flex-col gap-2">
                  <div className="text-sm text-slate-400">Sunrise</div>
                  <div className="text-white font-semibold">{formatTime(weather.sys?.sunrise)}</div>
                  <div className="text-sm text-slate-400 mt-1">Sunset</div>
                  <div className="text-white font-semibold">{formatTime(weather.sys?.sunset)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* optional raw debug (comment out) */}
        {/* <pre className="mt-4 text-xs text-white bg-black/20 p-3 rounded">{JSON.stringify(weather, null, 2)}</pre> */}
      </div>
    </div>
  );
}

/* Small reusable stat cell */
function Stat({ label, value, icon }) {
  return (
    <div className="bg-white/3 p-3 rounded-lg flex items-center gap-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-md bg-white/5">
        {icon ?? <div className="w-4 h-4 bg-white/10 rounded" />}
      </div>
      <div>
        <div className="text-sm text-slate-400">{label}</div>
        <div className="text-white font-semibold">{value}</div>
      </div>
    </div>
  );
}
