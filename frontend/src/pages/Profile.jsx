import Navbar from "../components/Navbar";

export default function Profile() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 px-4 flex justify-center">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Top Banner / Anime Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&w=1200&q=80"
              alt="Anime style banner"
              className="w-full h-48 object-cover"
            />

            {/* Circular Avatar */}
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                <img
                  src="https://i.pravatar.cc/150?img=68"
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="pt-16 pb-10 px-6 text-center">
            <h2 className="text-2xl font-semibold text-gray-900">John Doe</h2>
            <p className="text-gray-500 text-sm mb-6">johndoe@email.com</p>

            <div className="bg-gray-50 border border-gray-100 rounded-lg py-10 px-4">
              <h3 className="text-xl font-medium text-gray-700">
                🚧 Profile Section Coming Soon 🚧
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                We're working on bringing you editable profile features.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
