import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header';

const RootLayout = () => {
  return (
    <div>
      <Header />

      <main className="h-[calc(100vh-100px)] w-full"> 
        <Outlet />
        </main>
    </div>
  )
}

export default RootLayout;