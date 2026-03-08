import React, { useContext } from 'react';
import { UserContext } from '../../Context/UserContext/UserContext';

const UserForm = () => { 
    const { user, handleChange, handleSubmit } = useContext(UserContext)
    const { name, occupation, age, location } = user;
  return (
    <form className="flex flex-col gap-4 border-2 border-gray-300 rounded-md p-4 w-1/2 m-auto mt-32" onSubmit={handleSubmit}>
        <input type="text" placeholder='Name' className='border-2 border-gray-300 rounded-md p-2 w-full' onChange={handleChange} name="name" value={name} required/>
        <input type="text" placeholder='Occupation' className='border-2 border-gray-300 rounded-md p-2 w-full' onChange={handleChange} name="occupation" value={occupation} required/>
        <input type="number" placeholder='Age' className='border-2 border-gray-300 rounded-md p-2 w-full' onChange={handleChange} name="age" value={age} required/>
        <input type="text" placeholder='Location' className='border-2 border-gray-300 rounded-md p-2 w-full' onChange={handleChange} name="location" value={location} required/>
        <button type='submit' className='bg-blue-500 text-white p-2 rounded-md'>Submit</button>
    </form>
  )
}

export default UserForm