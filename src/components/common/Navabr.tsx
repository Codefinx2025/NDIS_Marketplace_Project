
export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm px-8 py-5 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-blue-700">
        BrandName
      </h1>

      <div className="hidden md:flex items-center gap-8 text-gray-700">
        <a href="#" className="hover:text-blue-600">Home</a>
        <a href="#" className="hover:text-blue-600">About</a>
        <a href="#" className="hover:text-blue-600">Services</a>
        <a href="#" className="hover:text-blue-600">Contact</a>
      </div>

      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
        Get Started
      </button>
      
    </nav>
  );
}
