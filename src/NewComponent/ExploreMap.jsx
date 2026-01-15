import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const ExploreMap = () => {
  return (
    <MapContainer
      center={[19.076, 72.8777]} // Mumbai
      zoom={12}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[19.07, 72.87]}>
        <Popup>Friend is here</Popup>
      </Marker>
    </MapContainer>
  );
};

export default ExploreMap;
