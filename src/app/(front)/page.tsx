import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

  
export default function HomeSection() {
  
  const services = [
    {
      id: 1,
      icon: '📚',
      title: 'พัฒนาเว็บไซต์การศึกษา',
      description: 'สร้างแพลตฟอร์มการเรียนรู้ออนไลน์ที่สมบูรณ์'
    },
    {
      id: 2,
      icon: '🔧',
      title: 'บริการซ่อมอุปกรณ์',
      description: 'ซ่อมแซมคอมพิวเตอร์และอุปกรณ์เทคโนโลยี'
    },
    {
      id: 3,
      icon: '📦',
      title: 'จำหน่ายอุปกรณ์',
      description: 'จัดหาสินค้าเทคโนโลยีที่มีคุณภาพ'
    }
  ];






  return (
    <div className="w-full min-h-screen flex flex-col">



      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-bl from-blue-200/40 to-cyan-200/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
      </div>

      <main className="flex-1 flex flex-col">
        <article className="flex-1 flex flex-col pt-12 sm:pt-16 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-4xl mx-auto flex-1">
            
            {/* Hero Title */}
            <div className="mb-8 sm:mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 leading-tight mb-4 sm:mb-6">
                HACKTECH
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent text-3xl sm:text-4xl lg:text-5xl">
                  SOLUTION
                </span>
              </h1>
              
              <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                เรามอบบริการที่ครอบคลุมตั้งแต่การพัฒนาเว็บไซต์ การซ่อมแซมอุปกรณ์ 
                ไปจนถึงจำหน่ายสินค้าเทคโนโลยีที่มีคุณภาพสูง
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 sm:mt-8 mb-12 sm:mb-16 flex flex-wrap gap-3">
              <Link
                href="/product"
                className="inline-flex justify-center items-center gap-2 rounded-lg bg-gradient-to-r from-slate-900 to-slate-800 px-4 py-2 text-sm font-medium text-white shadow-md hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300 hover:-translate-y-0.5 group"
              >
                เลือกซื้อสินค้า
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="/contact"
                className="inline-flex justify-center items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-200 hover:border-slate-400 hover:shadow-md transition-all duration-300 hover:bg-slate-50"
              >
                ติดต่อเรา
              </Link>
            </div>

            {/* Services Preview */}
            <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-slate-200">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-6 sm:mb-8">
                บริการของเรา
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="p-4 sm:p-6 bg-gradient-to-br from-white to-slate-50 rounded-xl sm:rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
                  >
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{service.icon}</div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-950 mb-2 group-hover:text-slate-700 transition-colors line-clamp-2">
                      {service.title}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </article>
      </main>
    </div>
  );
}