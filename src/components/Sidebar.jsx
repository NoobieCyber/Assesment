// src/components/Sidebar.js
import React from 'react';
import logo from '../assets/logo.png';

// You can find real SVG icons from libraries like 'heroicons'
const PlaceholderIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
  </svg>
);

const NavItem = ({ children, active = false, onClick }) => (
  <a
    href="#"
    onClick={onClick}
    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium ${
      active
        ? 'bg-blue-100 text-blue-700'
        : 'text-gray-700 hover:bg-gray-100'
    }`}
  >
    <PlaceholderIcon />
    <span>{children}</span>
  </a>
);

const CollapsibleSection = ({ title, children }) => (
  <div>
    <button className="flex items-center justify-between w-full py-2 text-sm font-semibold text-gray-500 hover:text-gray-900">
      <span>{title}</span>
      {/* Down Arrow Icon */}
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    <div className="pl-4 mt-2 space-y-1">{children}</div>
  </div>
);

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 bg-white p-5 border-r border-gray-200 flex flex-col h-full shadow-lg">
      <div className="flex items-center space-x-2 mb-8">
        {/* Logo */}
        <div className="w-8 h-8 bg-blue-600 rounded-md"></div>
        <span className="text-xl font-bold text-gray-900">Revilico</span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-2">
        <NavItem>Molecular design</NavItem>
        <NavItem>GenChem Run</NavItem>
        <NavItem>Scaffold Decoration</NavItem>
        
        <CollapsibleSection title="Pharmacophore">
          <NavItem>Pharmacophore Analy...</NavItem>
        </CollapsibleSection>

        <CollapsibleSection title="Revilico MD">
          <NavItem>Protein Water MD</NavItem>
          <NavItem 
            active={activeTab === 'docking'}
            onClick={() => setActiveTab('docking')}
          >
            Docking
          </NavItem>
          <NavItem>Protein Ligand</NavItem>
        </CollapsibleSection>
      </nav>

      {/* Account Section */}
      <div className="mt-auto">
        <div className="p-3 rounded-lg hover:bg-gray-100 flex items-center space-x-3 cursor-pointer">
          <img
            className="w-8 h-8 rounded-full"
            src={logo} // Placeholder for user avatar
            alt="User avatar"
          />
          <span className="text-sm font-medium text-gray-800">Account</span>
        </div>
        <a
          href="#"
          className="flex items-center space-x-3 p-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          {/* Sign Out Icon */}
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Sign out</span>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;