import React, { useContext } from 'react';
import { UserContext } from '../../Context/UserContext/UserContext';

const UserList = () => {
    const  { users, selectedUser, handleSelectedUser } = useContext(UserContext);
  return (
    <div>
        <select value={selectedUser ?? " "} onChange={(e) => handleSelectedUser(e.target.value)}>
            <option value="">Select a user</option>
            {users?.map((user) => (
                <option key={user?.name}>{user?.name}</option>
            ))}
        </select>
    </div>
  )
}

export default UserList