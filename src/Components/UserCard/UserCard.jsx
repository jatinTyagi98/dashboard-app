import React from 'react';
import { useContext } from 'react';
import { ThemeContext } from '../../Context/ThemeContext/ThemeContext';
import { UserContext } from '../../Context/UserContext/UserContext';

const UserCard = () => {
    const { theme } = useContext(ThemeContext)
    const { users, selectedUser } = useContext(UserContext);

    const user = users?.find((user) => user?.name === selectedUser);
    
  return (
    <div className={`${theme === "light" ? "bg-violet-500" : "bg-gray-800"} flex flex-col gap-2 m-auto border rounded shadow-2xl w-96 justify-center items-center ${theme === "light" ? "text-white" : "text-amber-400"} font-medium`}>
        <h2>Hi! My name is {selectedUser || "Guest"}</h2>
        <span>Occupation: {user?.occupation || "Vella"}</span>
        <span>age: {user?.age || 0}</span>
        <span>Location: {user?.location || "unknown"}</span>
    </div>
  )
}

export default UserCard