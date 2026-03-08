import React from 'react';
import { UserContext } from './UserContext';

const InitialState = {
    name: '',
    occupation: '',
    age: '',
    location: ''
}

const UserContextProvider = ({ children }) => {
    const [user, setUser] = React.useState(InitialState);
    const [users, setUsers] = React.useState([]);
    const [selectedUser, setSelectedUser] = React.useState(null)

     const handleChange = (e) => {
        const { name, value } = e.target;
        setUser((prev) => ({...prev, [name] : value}))
        console.log(name, value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setUsers((prev) => [...prev, user ]);
        console.log(users);
        window.alert(`User added successfully! Name: ${user.name}, Occupation: ${user.occupation}, Age: ${user.age}, Location: ${user.location}`);
        setUser({...InitialState})
        console.log({ users })
    }

    const handleSelectedUser = (value) => {
        setSelectedUser(value);
    }

  return (
    <UserContext.Provider value={{ user, users, handleChange, handleSubmit, selectedUser, handleSelectedUser }}>
        {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider