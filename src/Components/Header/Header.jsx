import React from 'react';
import { ThemeContext } from '../../Context/ThemeContext/ThemeContext';
import { UserContext } from '../../Context/UserContext/UserContext';

const Header = () => {
    const { theme, toggleTheme } = React.useContext(ThemeContext);
    const { selectedUser } = React.useContext(UserContext);
  return (
    <div className={`${theme === "light" ? "bg-blue-500" : "bg-gray-800"} p-4 ${theme === "light" ? "text-white" : "text-amber-400"} flex justify-between items-center`}>
        <div>
             <span className='mr-2'>👨🏼</span>
        <span className='text-lg font-medium'>Welcome {selectedUser || "Guest"}</span>
        </div>
        
        <button className='text-xl cursor-pointer' onClick={() => toggleTheme()}>{theme === "light" ? "☀️" : "🌙"}</button>
    </div>
  )
}

export default Header