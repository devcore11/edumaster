import { Menu, GraduationCap } from "lucide-react";

const Navbar = () => {
  const toggleSidebar = () => {
    const event = new CustomEvent("toggle-sidebar");
    window.dispatchEvent(event);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-[1300px] mx-auto flex justify-between items-center px-6 md:px-8 lg:px-10 py-4">
        <div className="flex items-center gap-2">
          <GraduationCap size={28} className="text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-900">EduMaster</h1>
        </div>

        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-indigo-600">Courses</a>
          <a href="#" className="hover:text-indigo-600">About</a>
          <a href="#" className="hover:text-indigo-600">Pricing</a>
          <a href="#" className="hover:text-indigo-600">Contact</a>
        </div>

        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded hover:bg-gray-100"
        >
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
