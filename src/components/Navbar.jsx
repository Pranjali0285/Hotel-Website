import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {navItems} from '../constants';
import logo from "../assets/profile_pictures/logo.png"

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);


  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-cneter flex-shrink-0">
            <img src={logo} alt="Logo" className='w-10 h-10' />
            <span className='text-xl tracking-tight'>HOTEL SNOWRIVER</span>
          </div>
        </div>
      </div>

    </nav>
  )
}
export default Navbar;