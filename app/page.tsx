import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="min-h-screen flex flex-col pt-10 ">

        {/* Profile */}
        <div className="mb-10 p-8 rounded-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <img
              src="/img3.jpg"
              alt="profile"
              className="rounded-lg w-48 h-auto md:w-72 md:order-2"
            />

            <div className="flex-1 md:order-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white">
                Halo, saya Muhammad Ihsanul Wahid
              </h1>

              <p className="mt-4 max-w-xl text-lg text-gray-600">
                Saya seorang Web & Mobile Developer yang suka membangun aplikasi dengan desain modern,
                performa cepat, dan pengalaman pengguna yang mulus. Saya percaya aplikasi yang baik adalah
                aplikasi yang bermanfaat dan menyenangkan digunakan.
              </p>

              <div className="mt-6 flex gap-4 justify-center md:justify-start">
                <Link href="#" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                  Lihat Proyek Saya
                </Link>
                <Link href="#" className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition">
                  Hubungi Saya
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* Projects */}
        <div className="py-10 flex flex-col">
          <h2 className="text-2xl text-white font-bold mb-6">Proyek Terbaru Saya</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="border rounded-lg text-white p-4 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Aplikasi Manajemen Tugas</h3>
              <p className="text-gray-600 mb-4">
                Aplikasi web untuk mengelola tugas harian dengan fitur penjadwalan dan pengingat.
              </p>
              <Link href="#" className="text-blue-600 hover:underline">
                Lihat Detail
              </Link>
            </div>

            <div className="border rounded-lg p-4 text-white hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Situs E-Commerce</h3>
              <p className="text-gray-600 mb-4">
                Platform e-commerce lengkap dengan sistem pembayaran dan manajemen inventaris.
              </p>
              <Link href="#" className="text-blue-600 hover:underline">
                Lihat Detail
              </Link>
            </div>

            <div className="border rounded-lg p-4 text-white hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Aplikasi Mobile Kebugaran</h3>
              <p className="text-gray-600 mb-4">
                Aplikasi mobile untuk melacak aktivitas kebugaran dan memberikan rekomendasi latihan.
              </p>
              <Link href="#" className="text-blue-600 hover:underline">
                Lihat Detail
              </Link>
            </div>
            
          </div>
        </div>
        
      </section>
    </div>
  );
}
