import { createContext } from "react";

export const UserContext = createContext({
    user: {},
    users: [],
    selectedUser: [],
    handleSelectedUser: () => {},
    handleChange: () => {},
    handleSubmit: () => {}
})