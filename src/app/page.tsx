export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800">

      {/* Navbar */}
      <nav className="sticky top-0 backdrop-blur bg-white/80 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

          <h1 className="text-xl font-semibold tracking-tight">
            HackTechSolution
          </h1>

          <div className="flex gap-6 text-sm text-gray-600">
            <a className="hover:text-black transition">Home</a>
            <a className="hover:text-black transition">Services</a>
            <a className="hover:text-black transition">About</a>
            <a className="hover:text-black transition">Contact</a>
          </div>

        </div>
      </nav>


      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-24 text-center">

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Welcome to HackTechSolution
        </h1>

        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          ซอฟต์แวร์สำเร็จรูปด้านการศึกษา พร้อมบริการ IT ครบวงจร
          ทั้งงานซ่อมคอมพิวเตอร์ และบริการประกอบคอมพิวเตอร์
          สำหรับองค์กร โรงเรียน และธุรกิจ
        </p>

        <div className="flex justify-center gap-4 mt-10">

          <button className="px-6 py-3 rounded-xl bg-black text-white shadow-lg hover:shadow-xl hover:scale-105 transition">
            ดูบริการ
          </button>

          <button className="px-6 py-3 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition">
            ติดต่อเรา
          </button>

        </div>

      </section>


      {/* SERVICES */}
      <section className="max-w-6xl mx-auto px-6 pb-32">

        <h2 className="text-3xl font-semibold text-center mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">


          {/* Service Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

            <div className="text-3xl mb-6">
              💻
            </div>

            <h3 className="text-xl font-semibold mb-3">
              Education Software
            </h3>

            <p className="text-gray-500">
              ระบบซอฟต์แวร์สำหรับโรงเรียน เช่น
              ระบบทะเบียนนักเรียน ระบบบริหารข้อมูล
              และระบบจัดการการศึกษา
            </p>

          </div>


          {/* Service Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

            <div className="text-3xl mb-6">
              🔧
            </div>

            <h3 className="text-xl font-semibold mb-3">
              Computer Repair
            </h3>

            <p className="text-gray-500">
              บริการซ่อมคอมพิวเตอร์ ซ่อมโน้ตบุ๊ค
              แก้ปัญหาระบบ และดูแลระบบ IT
              สำหรับองค์กรและบุคคลทั่วไป
            </p>

          </div>


          {/* Service Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">

            <div className="text-3xl mb-6">
              🖥️
            </div>

            <h3 className="text-xl font-semibold mb-3">
              PC Assembly
            </h3>

            <p className="text-gray-500">
              บริการประกอบคอมพิวเตอร์ตามความต้องการ
              สำหรับงานทั่วไป งานกราฟิก
              และงานโปรแกรมมิ่ง
            </p>

          </div>

        </div>

      </section>


      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} HackTechSolution
      </footer>

    </div>
  )
}