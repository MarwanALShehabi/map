// "use client";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   useMapEvents,
//   Popup,
// } from "react-leaflet";

// import "leaflet/dist/leaflet.css";
// import { useState } from "react";



// export default function MyMap() {
//   const [markers, setMarkers] = useState<{ lat: number; lng: number }[]>([]);
//   const [isAdding, setIsAdding] = useState(false);
//   const [selectedMarker, setSelectedMarker] = useState<{
//     lat: number;
//     lng: number;
//   } | null>(null);

//   function AddMarkerOnClick() {
//     useMapEvents({
//       click(e) {
//         if (isAdding) {
//           setMarkers([...markers, e.latlng]);
//           setIsAdding(false);
//         }
//       },
//     });
//     return null;
//   }

//   return (
//     <div className="relative w-full h-screen">
//       <MapContainer
//         center={[33.5, 36.3]}
//         zoom={10}
//         className="h-full w-full z-0"
//       >
//         <TileLayer
//           attribution='&copy; <a href="http://osm.org">OpenStreetMap</a>'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />
//         <AddMarkerOnClick />
//         {markers.map((pos, index) => (
//           <Marker
//             key={index}
//             position={pos}
//             eventHandlers={{
//               click: () => setSelectedMarker(pos),
//             }}
//           >
//             <Popup>ماركر رقم {index + 1}</Popup>
//           </Marker>
//         ))}
//       </MapContainer>

//       <button
//         title="إضافة ماركر"
//         onClick={() => setIsAdding(true)}
//         className="fixed bottom-5 right-5 bg-blue-600 text-white rounded-full w-14 h-14 text-3xl shadow-lg z-[1000]"
//       >
//         +
//       </button>

//       {selectedMarker && (
//         <div className="fixed top-0 right-0 w-64 h-full bg-white shadow-lg z-[1001] p-4 border-l">
//           <h2 className="text-xl font-bold mb-4">معلومات الماركر</h2>
//           <p>
//             <strong>Latitude:</strong> {selectedMarker.lat}
//           </p>
//           <p>
//             <strong>Longitude:</strong> {selectedMarker.lng}
//           </p>
//           <button
//             className="mt-4 px-3 py-2 bg-red-600 text-white rounded"
//             onClick={() => setSelectedMarker(null)}
//           >
//             إغلاق
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
