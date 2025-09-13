"use client";

import { useState } from "react";
import {
  MapPin,
  Menu,
  X,
  AlignJustify,
  LogIn,
  Store,
  Building2,
  ShoppingCart,
} from "lucide-react";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const services = [
    { name: "صيدلية الطائي", icon: Store, color: "text-emerald-600" },
    { name: "شركة اراكنو", icon: Building2, color: "text-purple-600" },
    { name: "متجر", icon: ShoppingCart, color: "text-orange-600" },
  ];

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[998] transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <header className="bg-gradient-to-r from-blue-800 via-blue-700 to-blue-600 text-white px-6 py-4 shadow-xl relative z-[999]">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <MapPin size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold">
                منصة الخدمات الجغرافية
              </h1>
              <p className="text-blue-100 text-sm hidden md:block">
                خدمات متكاملة لجميع احتياجاتك
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-4">
              <button className="bg-white text-blue-700 px-6 py-2.5 rounded-lg hover:bg-blue-50 transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2">
                <LogIn size={18} />
                تسجيل الدخول
              </button>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="bg-white/20 p-2.5 rounded-lg hover:bg-white/30 transition-all duration-200 backdrop-blur-sm hover:scale-105"
              >
                <AlignJustify size={20} />
              </button>
            </nav>

            <button
              className="md:hidden bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-[9999] transform transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <MapPin size={20} />
              </div>
              <h2 className="text-lg font-bold">الخدمات المتاحة</h2>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-all duration-200"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="p-6">
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-gray-50 hover:bg-blue-50 p-4 rounded-xl transition-all duration-200 cursor-pointer border border-gray-100 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-lg bg-white shadow-sm group-hover:shadow-md transition-all duration-200 ${service.color}`}
                  >
                    <service.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 group-hover:text-blue-700 transition-colors duration-200">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-500 group-hover:text-blue-600 transition-colors duration-200">
                      خدمة متاحة الآن
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold shadow-md hover:shadow-lg flex items-center justify-center gap-2">
              <LogIn size={18} />
              تسجيل الدخول
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
              منصة الخدمات الجغرافية © 2024
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
