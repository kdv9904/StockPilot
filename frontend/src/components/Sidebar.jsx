import React, { useEffect, useState } from 'react';
import {
  FaBox, FaCog, FaHome, FaShoppingCart,
  FaSignOutAlt, FaTable, FaTruck, FaUsers
} from 'react-icons/fa';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {useAuth} from '../context/AuthContext'

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <FaHome /> },
    { name: 'Products', path: '/admin/dashboard/products', icon: <FaTable /> },
    { name: 'Categories', path: '/admin/dashboard/categories', icon: <FaBox /> },
    { name: 'Orders', path: '/admin/dashboard/orders', icon: <FaShoppingCart /> },
    { name: 'Users', path: '/admin/dashboard/users', icon: <FaUsers /> },
    { name: 'Suppliers', path: '/admin/dashboard/suppliers', icon: <FaTruck /> },
    { name: 'Profile', path: '/admin/dashboard/profile', icon: <FaCog /> },
    { name: 'Logout', path: '/admin/dashboard/logout', icon: <FaSignOutAlt /> }
  ];

  const customerItems = [
    { name: 'Products', path: '/customer/dashboard/products', icon: <FaTable /> },
    { name: 'Profile', path: '/customer/dashboard/profile', icon: <FaCog /> },
    { name: 'Logout', path: '/customer/dashboard/logout', icon: <FaSignOutAlt /> }

  ]

  const {user} = useAuth();
  const [menuLinks, setMenuLinks] = useState(customerItems);
  useEffect(() => {
    if(user && user.role === 'admin'){
      setMenuLinks(menuItems);
    }
    if (location.pathname === '/admin/dashboard/logout' ||
    location.pathname === '/customer/dashboard/logout') {
      const logoutHandler = async () => {
        try {
          await axios.post('http://localhost:5000/api/users/logout', {}, { withCredentials: true });
          navigate('/login');
        } catch (error) {
          console.error('Logout failed:', error);
        }
      };
      logoutHandler();
    }
  }, [location.pathname, navigate]);

  return (
    <div className="fixed left-0 top-0 h-screen w-16 md:w-64 bg-gradient-to-b from-green-500 via-lime-400 to-green-500 text-white shadow-lg z-50 flex flex-col transition-all duration-500 rounded-tr-3xl rounded-br-3xl overflow-hidden">
      
      {/* Logo */}
      <div className="flex items-center justify-center md:justify-start gap-3 px-4 py-5 border-b border-white/20">
        <span className="text-3xl md:text-2xl">📦</span>
        <span className="hidden md:block text-xl font-bold">IMS</span>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto mt-3 px-2 md:px-4">
        <ul className="space-y-2">
          {menuLinks.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                end={item.path === '/admin/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition duration-300 ease-in-out group 
                   ${isActive
                     ? 'bg-green-700 shadow-md shadow-green-900/30 text-white font-semibold'
                     : 'hover:bg-green-600 hover:shadow text-white/90 hover:text-white'}`
                }
              >
                {({ isActive }) => isActive && (
                  <div className="absolute left-0 h-10 w-1 bg-white rounded-r-full animate-pulse"></div>
                )}

                <div className="text-xl group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                <span className="hidden md:block text-sm">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="text-xs text-white/80 text-center px-4 py-2 border-t border-white/20">
        © {new Date().getFullYear()} Inventory MS
      </div>
    </div>
  );
};

export default Sidebar;
