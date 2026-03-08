'use client';

import { ArrowLeft, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Contact() {
  // พิกัดของสถานที่ - แก้ไขที่นี่
  const locationData = {
    lat: 15.8700,
    lng: 100.9925,
    name: 'Krokphra, Nakhonsawan, Thailand',
    address: 'krokphra, Nakhonsawan, Thailand'
  };

  // สร้าง Google Maps Embed URL จากพิกัด
  const mapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.7540!2d${locationData.lng}!3d${locationData.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s!2s${encodeURIComponent(locationData.name)}!5e0!3m2!1sen!2sth!4v1694000000000`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}


      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info Section */}
          <div className="space-y-8">
            <div>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                เราตั้งอยู่ที่นครสวรรค์ พร้อมให้บริการและตอบคำถาม
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {/* Location */}
              <div className="group cursor-pointer p-5 rounded-lg border border-slate-200 hover:border-slate-400 hover:bg-white transition-all duration-300 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-blue-50 transition-colors duration-300">
                    <MapPin size={20} className="text-slate-700 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Location</h3>
                    <p className="text-slate-600 text-sm">
                      {locationData.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <a
                href="tel:+66123456789"
                className="group block p-5 rounded-lg border border-slate-200 hover:border-slate-400 hover:bg-white transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-blue-50 transition-colors duration-300">
                    <Phone size={20} className="text-slate-700 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Phone</h3>
                    <p className="text-slate-600 text-sm hover:text-blue-600 transition-colors">
                      +66 (0) 123-456-789
                    </p>
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@example.com"
                className="group block p-5 rounded-lg border border-slate-200 hover:border-slate-400 hover:bg-white transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-blue-50 transition-colors duration-300">
                    <Mail size={20} className="text-slate-700 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                    <p className="text-slate-600 text-sm hover:text-blue-600 transition-colors">
                      hacktech@hacktechservice.com
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Map Section */}
          <div className="h-full min-h-[500px] rounded-xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <iframe
              width="100%"
              height="500"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen={true}
              referrerPolicy="no-referrer-when-downgrade"
              src={mapsEmbedUrl}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="my-16 border-t border-slate-200"></div>

        {/* CTA Section */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-light text-slate-900 mb-4 tracking-tight">
            Ready to connect?
          </h2>
          <p className="text-slate-600 mb-8">
            ส่งข้อความถึงเราผ่านช่องทางติดต่อที่สะดวกสำหรับคุณ เราจะตอบกลับโดยเร็วที่สุด
          </p>
          <Link
            href="mailto:hello@example.com"
            className="inline-block px-8 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors duration-300 font-medium text-sm tracking-wide"
          >
            Send us an Email
          </Link>
        </div>
      </div>
    </div>
  );
}