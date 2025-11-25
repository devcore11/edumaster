import { useEffect, useState } from "react";
import { X, BookOpen, Layers, Users, Phone } from "lucide-react";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen((prev) => !prev);
    window.addEventListener("toggle-sidebar", handler);
    return () => window.removeEventListener("toggle-sidebar", handler);
  }, []);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-50"
          onClick={() => setOpen(false)}
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform 
        ${open ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300`}
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-300">
          <h2 className="text-xl font-semibold">Menu</h2>
          <button onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col gap-6 p-6 text-gray-700">
          <a href="/" className="flex items-center gap-3 hover:text-indigo-600">
            <BookOpen /> Courses
          </a>
          <a href="/categories" className="flex items-center gap-3 hover:text-indigo-600">
            <Layers /> Categories
          </a>
          <a href="/instructors" className="flex items-center gap-3 hover:text-indigo-600">
            <Users /> Instructors
          </a>
          <a href="/contact" className="flex items-center gap-3 hover:text-indigo-600">
            <Phone /> Contact Us
          </a>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
