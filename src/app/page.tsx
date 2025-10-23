import Image from "next/image";
import CameraButtonClient from "@/components/CameraButtonClient";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black text-black dark:text-white">
      <header className="relative h-56 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
        {/* decorative header */}
        <div className="absolute inset-0 opacity-20 bg-[url('/header.png')] bg-cover mix-blend-overlay" />
      </header>

      <section className="mx-auto max-w-2xl -mt-24 px-6">
        <div className="bg-white dark:bg-[#0b0b0b] rounded-xl shadow-lg p-8 text-center">
          <div className="relative mx-auto w-40 h-40 rounded-full overflow-hidden border-4 border-white dark:border-white shadow-md -mt-5">
              <Image src="/Profile.png" alt="Profile" fill className="object-cover" />
            </div>

          <h1 className="mt-4 text-2xl font-semibold">Jasper Espinoza</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Keyboard Enthusiast</p>

          <p className="mt-6 text-sm text-gray-700 dark:text-gray-300">I am an aspiring 20-year-old developer with a passion for creating innovative solutions. blah blah blah</p>

          <div className="mt-6 flex justify-center gap-3">
            <CameraButtonClient />
          </div>
        </div>
      </section>
    </main>
  );
}
 