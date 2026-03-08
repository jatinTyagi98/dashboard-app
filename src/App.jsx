import React from 'react'
import Dashboard from './Components/Dashboard'
import { ThemeContext } from './Context/ThemeContext/ThemeContext';
import ThemeProvider from './Context/ThemeContext/ThemeProvider';
import UserContextProvider from './Context/UserContext/UserContextProvider';

function App() {

  return (
    <>
         <ThemeProvider>
          <UserContextProvider>
            <Dashboard />
          </UserContextProvider>
         </ThemeProvider>
    </>
  )
}

export default App
