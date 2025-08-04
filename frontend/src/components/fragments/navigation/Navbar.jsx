import { useEffect, useState } from 'react';
import { IoMenu } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [sideBarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sideBarOpen);
  };

  useEffect(() => {
    const closeSidebar = (e) => {
      if (!e.target.closest('header') && !e.target.closest('aside')) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('click', closeSidebar);
    return () => {
      document.removeEventListener('click', closeSidebar);
    };
  }, []);

  return (
    <header className="bg-white fixed top-0 inset-x-0 py-2 px-[5%] shadow-md z-50">
      <nav className="flex justify-between items-center">
        <a href="#" className="w-[50px] h-[50px] md:w-[70px] md:h-[70px]">
          <img
            src="/public/logo-2.png"
            alt="Logo KKN Sungai Luar"
            className="w-full object-cover"
          />
        </a>
        <div className=" hidden sm:block">
          <ul className="flex p-4 gap-2 text-sm md:text-lg">
            <li className="cursor-pointer hover:text-primary transition-colors">
              <Link to="/" className="w-full">
                Beranda
              </Link>
            </li>
            <li className="cursor-pointer hover:text-primary transition-colors">
              <Link to="/" className="w-full ">
                Profile
              </Link>
            </li>
            <li className="cursor-pointer hover:text-primary transition-colors">
              <Link to="/" className="w-full ">
                UMKM
              </Link>
            </li>
          </ul>
        </div>
        <div
          onClick={toggleSidebar}
          className="text-2xl cursor-pointer sm:hidden"
        >
          <IoMenu />
        </div>
      </nav>
      <div
        className={`absolute top-full w-[250px] bg-white h-screen shadow-md ${
          sideBarOpen ? 'right-0' : '-right-full'
        } transition-all duration-300 sm:hidden`}
      >
        <ul className="flex flex-col p-4 gap-2">
          <li className="flex bg-slate-100 py-2 px-4 rounded-sm hover:bg-primary transition-colors">
            <Link to="/" className="w-full text-sm">
              Beranda
            </Link>
          </li>
          <li className="flex bg-slate-100 py-2 px-4 rounded-sm hover:bg-primary transition-colors">
            <Link to="/" className="w-full text-sm">
              Profile
            </Link>
          </li>
          <li className="flex bg-slate-100 py-2 px-4 rounded-sm hover:bg-primary transition-colors">
            <Link to="/" className="w-full text-sm">
              UMKM
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
