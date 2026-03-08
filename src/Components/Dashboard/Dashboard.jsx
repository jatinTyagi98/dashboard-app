import React from 'react'
import Header from '../Header'
import UserCard from '../UserCard'
import UserForm from '../UserForm'
import UserList from '../UserList'

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-4">
        <Header />
        <UserCard />
        <UserList />
        <UserForm />
    </div>
  )
}

export default Dashboard