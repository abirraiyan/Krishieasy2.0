import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png"
});

export default function HomePage() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [sensorData, setSensorData] = useState({
    temperature: "--",
    moisture: "--",
    lora: "--",
    npk: "--"
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData({
        temperature: `${(25 + Math.random() * 5).toFixed(1)}°C`,
        moisture: `${(30 + Math.random() * 20).toFixed(0)}%`,
        lora: "Connected",
        npk: `N: ${30 + Math.floor(Math.random() * 10)} | P: ${20 + Math.floor(Math.random() * 10)} | K: ${45 + Math.floor(Math.random() * 10)}`
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const sectionData = [
    {
      title: "Sensor Probe",
      features: [
        { label: "✔️ EML", description: "Electromagnetic sensors are used to detect soil composition and salinity." },
        { label: "✔️ LoRa", description: "Long-range radio technology for connecting sensors over wide fields." },
        { label: "✔️ NPK", description: "Measures nitrogen, phosphorus, and potassium levels for fertilization." }
      ],
      image: "https://www.shutterstock.com/image-photo/close-hand-farmer-use-soil-600nw-2170759157.jpg"
    },
    {
      title: "Precision Agriculture",
      features: [
        { label: "🖥️ Live Monitoring", description: "Real-time dashboard of farm health and sensor data." },
        { label: "🌐 Sensor Gateway", description: "Central unit that collects and relays sensor readings." },
        { label: "📍 Survey (Field)", description: "Map-based field survey to track different zones and crops." },
        { label: "💧 Precision Irrigation", description: "Delivers water only where and when needed to save resources." }
      ],
      image: "https://cdn-ilccjcp.nitrocdn.com/kUqSgfkOAatBTySULySRafklOQMXBHwf/assets/images/optimized/rev-c524747/nascenia.com/wp-content/uploads/2021/07/Innominds-Solution-for-Precision-Agriculture.jpg"
    },
    {
      title: "Farming Automation",
      features: [
        { label: "🛠️ Irrigation Automation", description: "Automates watering schedules based on sensor feedback." }
      ],
      image: "https://www.shutterstock.com/image-photo/automatic-sprinkler-irrigation-system-watering-600nw-2498509027.jpg"
    },
    {
      title: "Sensor Fusion",
      features: [
        { label: "☁️ Weather Satellite API", description: "Integrates external weather data for forecast-based actions." },
        { label: "🧠 On-field Sensors", description: "Devices embedded in the field to track crop and soil changes." },
        { label: "🌬️ Air Monitor Sensors", description: "Detect humidity, pollutants, and CO2 levels in real time." }
      ],
      image: "https://thumbs.dreamstime.com/b/smart-farming-agricultural-technology-iot-connectivity-future-agriculture-digital-sensors-rows-young-green-plants-386304434.jpg"
    }
  ];

  return (
    <div data-theme="abyss" className="min-h-screen font-sans overflow-x-hidden relative text-green-300">
      {/* Top Navigation */}
      <header className="w-full shadow-sm sticky top-0 z-50 bg-base-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-base-200">
          <h1 className="text-2xl font-bold text-green-200">🌿 krishieasy</h1>
          <button className="hidden md:block bg-white text-green-500 font-medium px-5 py-2 rounded-lg shadow hover:bg-base-300">Login</button>
          <button className="md:hidden" onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}>
            {isMobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {isMobileNavOpen && (
          <div className="md:hidden bg-base-100 border-b px-6 py-4 space-y-2">
            <button className="w-full mt-2 bg-white text-green-500 font-medium px-5 py-2 rounded-lg shadow hover:bg-base-300">Login</button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-[url('https://thumbs.dreamstime.com/b/indian-farmer-holding-crop-plant-his-wheat-field-indian-farmer-holding-crop-plant-his-wheat-field-123557695.jpg')] bg-cover bg-center min-h-[80vh] flex items-center justify-center">
        <div className="bg-black/50 w-full h-full absolute inset-0" />
        <div className="z-10 relative text-center text-white px-4 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold mb-4">Smart Agriculture Monitoring</h2>
          <p className="text-base sm:text-lg md:text-xl mb-6">Real-time insights. Automated actions. Greener yields.</p>
          <a href="#live-stats" className="bg-white text-green-500 px-6 py-3 rounded-lg font-medium shadow hover:bg-base-300">Get Started</a>
        </div>
      </section>

      {/* Live Sensor Cards Section */}
      <section id="live-stats" className="py-12 px-6 md:px-16 bg-base-200">
        <h2 className="text-3xl font-bold text-center text-white mb-10">📊 Live Field Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl shadow-md bg-red-800 text-white">
            <h3 className="text-lg font-semibold">🌡️ Temperature</h3>
            <p className="text-xl sm:text-2xl font-bold mt-2">{sensorData.temperature}</p>
          </div>
          <div className="p-6 rounded-xl shadow-md bg-blue-800 text-white">
            <h3 className="text-lg font-semibold">💧 Moisture</h3>
            <p className="text-xl sm:text-2xl font-bold mt-2">{sensorData.moisture}</p>
          </div>
          <div className="p-6 rounded-xl shadow-md bg-purple-800 text-white">
            <h3 className="text-lg font-semibold">📡 LoRaWAN</h3>
            <p className="text-xl sm:text-2xl font-bold mt-2">{sensorData.lora}</p>
          </div>
          <div className="p-6 rounded-xl shadow-md bg-green-800 text-white">
            <h3 className="text-lg font-semibold">🌿 NPK Sensor</h3>
            <p className="text-xl sm:text-2xl font-bold mt-2">{sensorData.npk}</p>
          </div>
        </div>
      </section>

      {/* Feature Sections in Zigzag Layout */}
      {sectionData.map((section, idx) => (
        <section
          key={idx}
          id={section.title.toLowerCase().replace(/\s/g, "-")}
          className="px-6 md:px-16 py-14 bg-base-100 border-b border-base-200"
        >
          <div className={`grid grid-cols-1 md:grid-cols-2 items-center gap-6 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className={idx % 2 !== 0 ? 'md:order-2' : ''}>
              <img src={section.image} alt={section.title} className="w-full rounded-xl shadow" />
            </div>
            <div className={idx % 2 !== 0 ? 'md:order-1' : ''}>
              <h2 className="text-2xl sm:text-3xl font-bold text-green-600 mb-6">{section.title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.features.map((f, i) => (
                  <div key={i} className="bg-base-200 p-4 rounded-xl shadow text-white">
                    <h4 className="font-semibold text-green-400 mb-1">{f.label}</h4>
                    <p className="text-sm leading-relaxed">{f.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Map Section */}
      <section id="map" className="px-6 md:px-16 py-14 bg-base-200 border-t border-base-300">
        <h2 className="text-3xl font-bold text-center text-white mb-8">🗺️ Field Location(Bangladesh)</h2>
        <div className="w-full h-[500px] rounded-xl overflow-hidden shadow-lg">
          <MapContainer
            center={[23.798197009844138, 90.4497314537538]}
            zoom={35}
            scrollWheelZoom={true}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[23.798197009844138, 90.4497314537538]}>
              <Popup>📍 Your Farm is Here (Dhaka)</Popup>
            </Marker>
          </MapContainer>
        </div>
      </section>

      {/* Floating CTA Button */}
      <button
        className="fixed bottom-6 right-6 z-50 bg-white text-green-500 px-4 py-3 rounded-full shadow-lg hover:bg-base-300 flex items-center gap-2"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to Top <ArrowUpRight className="w-4 h-4" />
      </button>
    </div>
  );
}
