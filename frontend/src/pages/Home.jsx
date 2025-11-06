import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-28 px-10 max-w-7xl mx-auto">
        <section className="flex flex-col md:flex-row items-center justify-between mb-24">
          <div className="max-w-xl mb-10 md:mb-0">
            <h1 className="text-6xl font-extrabold tracking-tight leading-tight mb-6 text-black">
              Swap. Coordinate. Simplify Your Schedule.
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              SlotSwapper helps teams and organizations easily manage and swap their shifts or time slots with transparency and convenience.
            </p>
            <div className="space-x-4">
              <Link to="/register" className="inline-block bg-black text-white uppercase font-semibold tracking-widest px-14 py-4 rounded-sm hover:bg-gray-900 transition">Get Started</Link>
              <Link to="/login" className="inline-block text-black uppercase font-semibold tracking-widest px-14 py-4 border border-black rounded-sm hover:bg-black hover:text-white transition">Login</Link>
            </div>
          </div>

          <div className="flex-1">
            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80" alt="Team coordination illustration" className="rounded-lg shadow-lg w-full max-w-md mx-auto" />
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-12 text-black">Featured Slots & Events</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { id: 1, title: "Morning Hospital Shift", description: "Assist in emergency triage and patient handling.", date: "2025-11-10", location: "City Hospital" },
              { id: 2, title: "Community Health Workshop", description: "2-hour session on first aid and CPR.", date: "2025-11-14", location: "Community Hall" },
              { id: 3, title: "Blood Donation Camp", description: "Coordinate with RedCross and register participants.", date: "2025-11-22", location: "Downtown Center" },
            ].map(e => (
              <article key={e.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-lg transition">
                <div className="bg-gray-200 h-48 w-full"></div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <h3 className="text-2xl font-semibold mb-3 text-black">{e.title}</h3>
                  <p className="text-gray-600 line-clamp-3 mb-4">{e.description}</p>
                  <div className="flex justify-between items-center text-gray-500 text-sm">
                    <span>{e.date}</span>
                    <span>{e.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
