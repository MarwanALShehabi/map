"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvent,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useState, useRef, useEffect } from "react";
import {
  Plus,
  X,
  MapPin,
  Building2,
  Store,
  ShoppingCart,
  Edit3,
  Trash2,
  Save,
  XCircle,
} from "lucide-react";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/icons/marker-icon-2x.png",
  iconUrl: "/icons/marker-icon.png",
  shadowUrl: "/icons/marker-shadow.png",
});

interface Service {
  id: number;
  name: string;
  description: string;
  lat: number;
  lng: number;
  type: "pharmacy" | "company" | "store";
}

function AddServiceOnClick({
  onClick,
  active,
}: {
  onClick: (lat: number, lng: number) => void;
  active: boolean;
}) {
  useMapEvent("click", (e) => {
    if (active) {
      onClick(e.latlng.lat, e.latlng.lng);
    }
  });
  return null;
}

const serviceIcons = {
  pharmacy: Store,
  company: Building2,
  store: ShoppingCart,
};

const serviceColors = {
  pharmacy: "text-green-600 bg-green-100",
  company: "text-blue-600 bg-blue-100",
  store: "text-orange-600 bg-orange-100",
};

export default function SimpleMap() {
  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      name: "صيدلية الطائي",
      description: "صيدلية متكاملة تقدم جميع الأدوية والمستلزمات الطبية",
      lat: 36.2021,
      lng: 37.1343,
      type: "pharmacy",
    },
    {
      id: 2,
      name: "شركة اراكنو",
      description: "شركة برمجيات متخصصة في تطوير التطبيقات والمواقع",
      lat: 36.2055,
      lng: 37.1401,
      type: "company",
    },
    {
      id: 3,
      name: "متجر الأسرة",
      description: "متجر شامل لجميع احتياجات الأسرة والمنزل",
      lat: 36.2002,
      lng: 37.1302,
      type: "store",
    },
  ]);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [newLocation, setNewLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "store" as Service["type"],
  });
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const onMarkerClick = (service: Service) => {
    setSelectedService(service);
    setFormVisible(false);
    setIsAdding(false);
    setIsEditing(false);
    setNewLocation(null);
    setError("");
  };

  const handleMapClick = (lat: number, lng: number) => {
    if (!formVisible && isAdding) {
      setNewLocation({ lat, lng });
      setFormVisible(true);
      setError("");
      setFormData({ name: "", description: "", type: "store" });
      setIsAdding(false);
      setSelectedService(null);
      setIsEditing(false);
    }
  };

  const startEditing = () => {
    if (!selectedService) return;
    setFormData({
      name: selectedService.name,
      description: selectedService.description,
      type: selectedService.type,
    });
    setNewLocation({ lat: selectedService.lat, lng: selectedService.lng });
    setFormVisible(true);
    setIsEditing(true);
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.description.trim()) {
      setError("يرجى تعبئة جميع الحقول");
      return;
    }
    if (!newLocation) return;

    if (isEditing && selectedService) {
      // تعديل خدمة موجودة
      const updatedServices = services.map((service) =>
        service.id === selectedService.id
          ? {
              ...service,
              name: formData.name.trim(),
              description: formData.description.trim(),
              lat: newLocation.lat,
              lng: newLocation.lng,
              type: formData.type,
            }
          : service
      );
      setServices(updatedServices);
      setSelectedService({
        ...selectedService,
        name: formData.name.trim(),
        description: formData.description.trim(),
        lat: newLocation.lat,
        lng: newLocation.lng,
        type: formData.type,
      });

      setFormVisible(false);
      setIsEditing(false);
    } else {
      // إضافة خدمة جديدة
      const newService: Service = {
        id: services.length + 1,
        name: formData.name.trim(),
        description: formData.description.trim(),
        lat: newLocation.lat,
        lng: newLocation.lng,
        type: formData.type,
      };
      setServices([...services, newService]);
      setSelectedService(newService);
      setFormVisible(false);
      setIsAdding(false);
    }

    setFormData({ name: "", description: "", type: "store" });
    setNewLocation(null);
    setError("");
  };

  const handleCancel = () => {
    setFormVisible(false);
    setNewLocation(null);
    setFormData({ name: "", description: "", type: "store" });
    setError("");
    setIsAdding(false);
    setIsEditing(false);
  };

  const deleteService = (id: number) => {
    setServices(services.filter((service) => service.id !== id));
    setSelectedService(null);
    setFormVisible(false);
    setIsAdding(false);
    setIsEditing(false);
  };

  return (
    <>
      <MapContainer
        center={[36.2021, 37.1343]}
        zoom={13}
        style={{ height: "100vh", width: "100vw" }}
        scrollWheelZoom={true}
        className="z-0"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <AddServiceOnClick onClick={handleMapClick} active={isAdding} />

        {services.map((service) => (
          <Marker
            key={service.id}
            position={[service.lat, service.lng]}
            eventHandlers={{
              click: () => onMarkerClick(service),
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`p-1 rounded-full ${
                      serviceColors[service.type]
                    }`}
                  >
                    {(() => {
                      const Icon = serviceIcons[service.type];
                      return <Icon size={16} />;
                    })()}
                  </div>
                  <h3 className="font-bold text-gray-800">{service.name}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  {service.description}
                </p>
                <div className="text-xs text-gray-500">
                  📍 {service.lat.toFixed(4)}, {service.lng.toFixed(4)}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {formVisible && newLocation && (
          <Marker position={[newLocation.lat, newLocation.lng]}>
            <Popup
              closeOnClick={false}
              autoClose={false}
              className="custom-form-popup"
            >
              <div className="p-4 min-w-[280px]">
                <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <Edit3 size={18} className="text-blue-600" />
                      تعديل الخدمة
                    </>
                  ) : (
                    <>
                      <Plus size={18} className="text-blue-600" />
                      إضافة خدمة جديدة
                    </>
                  )}
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      اسم الخدمة
                    </label>
                    <input
                      type="text"
                      placeholder="أدخل اسم الخدمة"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      نوع الخدمة
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as Service["type"],
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="store">متجر</option>
                      <option value="pharmacy">صيدلية</option>
                      <option value="company">شركة</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      الوصف
                    </label>
                    <textarea
                      placeholder="أدخل وصف الخدمة"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    />
                  </div>

                  {error && (
                    <div className="text-red-600 text-sm bg-red-50 p-2 rounded-lg">
                      {error}
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleSubmit}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <Save size={16} />
                      حفظ
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <XCircle size={16} />
                      إلغاء
                    </button>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* زر إضافة الخدمة */}
      <button
        onClick={() => {
          setIsAdding(true);
          setFormVisible(false);
          setSelectedService(null);
          setIsEditing(false);
          setError("");
        }}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg transition-all duration-300 z-[1000] flex items-center justify-center bg-blue-600 hover:bg-blue-700 hover:scale-110`}
        title="إضافة خدمة جديدة"
      >
        <Plus size={24} className="text-white" />
      </button>

      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 bg-black/40 z-[1090] cursor-pointer"
          aria-label="إغلاق تفاصيل الخدمة"
        />
      )}

      {/* السايدبار */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transition-transform duration-300 ease-in-out z-[1100] ${
          selectedService ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {selectedService && (
          <div className="h-full flex flex-col">
            {" "}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">تفاصيل الخدمة</h2>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
                  aria-label="إغلاق السايدبار"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl bg-white/20 backdrop-blur-sm`}>
                  {(() => {
                    const Icon = serviceIcons[selectedService.type];
                    return <Icon size={24} className="text-white" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">
                    {selectedService.name}
                  </h3>
                  <p className="text-blue-100 text-sm capitalize">
                    {selectedService.type === "pharmacy"
                      ? "صيدلية"
                      : selectedService.type === "company"
                      ? "شركة"
                      : "متجر"}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <Edit3 size={16} className="text-blue-600" />
                    الوصف
                  </h4>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg leading-relaxed">
                    {selectedService.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <MapPin size={16} className="text-blue-600" />
                    الموقع الجغرافي
                  </h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">خط العرض:</span>
                        <p className="font-mono font-semibold text-gray-800">
                          {selectedService.lat.toFixed(6)}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">خط الطول:</span>
                        <p className="font-mono font-semibold text-gray-800">
                          {selectedService.lng.toFixed(6)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    الإجراءات
                  </h4>
                  <div className="space-y-2">
                    <button
                      onClick={startEditing}
                      className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 font-medium"
                    >
                      <Edit3 size={16} />
                      تعديل المعلومات
                    </button>
                    <button
                      onClick={() => deleteService(selectedService.id)}
                      className="w-full bg-red-50 hover:bg-red-100 text-red-700 px-4 py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 font-medium"
                    >
                      <Trash2 size={16} />
                      حذف الخدمة
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <p className="text-center text-sm text-gray-500">
                منصة الخدمات الجغرافية © 2024
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
