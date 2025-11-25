import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10">
        
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold mb-4">EduMaster</h3>
          <p className="text-gray-400">
            Learn modern skills and grow your career with our expert-designed
            courses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-3 text-gray-300">
            <li><a href="#" className="hover:text-indigo-400">Courses</a></li>
            <li><a href="#" className="hover:text-indigo-400">Pricing</a></li>
            <li><a href="#" className="hover:text-indigo-400">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-400">Support</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold text-lg mb-4">Connect With Us</h4>
         
           <div className="mt-4">
            <p className="text-gray-400">support@edumaster  .com</p>
            <p className="text-gray-400">+1 (555) 123-4567</p>
          </div>
           <div className="flex gap-4 mt-4">
            <Facebook size={18} className="cursor-pointer hover:text-indigo-400" />
            <Instagram size={18} className="cursor-pointer hover:text-indigo-400" />
            <Twitter size={18} className="cursor-pointer hover:text-indigo-400" />
           
          </div>
        </div>

      </div>

      <p className="text-center text-gray-500 mt-10 text-sm">
        © {new Date().getFullYear()} EduMaster. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
