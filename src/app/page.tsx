import Link from "next/link";
import Image from "next/image";

export default function CollegeWebsite() {
  return (
    <main className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-blue-700 italic">🏫 City College</h1>
          <ul className="flex gap-6 text-lg italic">
            <li><Link href="#home" className="hover:text-blue-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-blue-600">About</Link></li>
            <li><Link href="#services" className="hover:text-blue-600">Departments</Link></li>
            <li><Link href="#contact" className="hover:text-blue-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section
        id="home"
        className="relative h-[70vh] flex items-center justify-center text-center text-white"
      >
        <Image
          src="/cd.jpg"
          alt="College Building"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 z-[-1]"
        />
        <div className="bg-black/50 p-8 rounded-xl">
          <h2 className="text-5xl font-extrabold italic mb-4">Welcome to City College</h2>
          <p className="text-lg italic mb-6">
            Quality Education for a Bright Future ✨
          </p>
          <a
            href="#contact"
            className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Apply Now
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-6">About Us</h2>
        <p className="text-lg italic max-w-2xl mx-auto text-gray-700">
          City College is committed to providing high-quality education, fostering
          innovation, and developing future leaders. With modern classrooms, experienced
          faculty, and extracurricular activities, we shape students for success.
        </p>
        <div className="mt-8 flex justify-center">
          <Image
            src="/cs.jpg"
            alt="College Students"
            width={450}
            height={280}
            className="rounded-xl shadow"
          />
        </div>
      </section>

      {/* Services / Departments Section */}
      <section id="services" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-12">Our Departments</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/sd.jpg" alt="Science Dept" width={300} height={200} className="rounded-md mx-auto"/>
            <h3 className="text-xl font-semibold italic text-blue-700 mt-4">Science</h3>
            <p className="text-gray-600 italic mt-2">
              Advanced labs and research opportunities in Physics, Chemistry, and Biology.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/cs.jpg" alt="Commerce Dept" width={300} height={200} className="rounded-md mx-auto"/>
            <h3 className="text-xl font-semibold italic text-blue-700 mt-4">Commerce</h3>
            <p className="text-gray-600 italic mt-2">
              Accounting, Finance, and Business Studies for future entrepreneurs.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/ar.jpg" alt="Arts Dept" width={300} height={200} className="rounded-md mx-auto"/>
            <h3 className="text-xl font-semibold italic text-blue-700 mt-4">Arts</h3>
            <p className="text-gray-600 italic mt-2">
              Literature, History, and Fine Arts to inspire creativity and culture.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-6">Contact Us</h2>
        <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 rounded-md"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-2 rounded-md"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-2 rounded-md"
          ></textarea>
          <button className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 py-6 text-center">
        <p className="text-gray-700 italic">
          © 2025 City College. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
