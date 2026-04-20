import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Popup, Circle, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// 🔥 Map controller (zoom to selected)
function FlyToLocation({ selectedArea }) {
  const map = useMap();

  useEffect(() => {
    if (selectedArea) {
      map.flyTo([selectedArea.lat, selectedArea.lng], 10);
    }
  }, [selectedArea, map]);

  return null;
}

function App() {
  const [areas, setAreas] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedArea, setSelectedArea] = useState(null);

  useEffect(() => {
    // ✅ FIXED API URL
    fetch("https://urban-growth-ai-gggr.onrender.com/api/areas")
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data); // debug
        setAreas(data);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  // 🔍 Filter areas based on search
  const filteredAreas = areas.filter(area =>
    area.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      
      {/* 🔍 SEARCH BAR */}
      <div style={{
        position: "absolute",
        top: 10,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1000,
        background: "white",
        padding: "10px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
      }}>
        <input
          type="text"
          placeholder="Search city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />
      </div>

      <MapContainer center={[30.73, 76.78]} zoom={3} style={{ height: "100%", width: "100%" }}>
        
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FlyToLocation selectedArea={selectedArea} />

        {filteredAreas.map((area, index) => (
          <Circle
            key={index}
            center={[area.lat, area.lng]}
            radius={area.score * 500}
            eventHandlers={{
              click: () => setSelectedArea(area)
            }}
            pathOptions={{
              color:
                area.score > 6
                  ? "red"
                  : area.score > 5
                  ? "yellow"
                  : "green"
            }}
          >
            <Popup>
              <h3>{area.name}</h3>
              <p>Growth Score: {area.score}</p>
            </Popup>
          </Circle>
        ))}
      </MapContainer>
    </div>
  );
}

export default App;