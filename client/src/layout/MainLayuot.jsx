import { Navbar } from "@/components/ui/Navbar";
import React from 'react'
import {Outlet } from 'react-router-dom'
export const MainLayuot = () => {
  return (
    <div>
        <Navbar/>
        <div>
            <Outlet/>
        </div>
    </div>
  )
}
