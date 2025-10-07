import React from 'react'
import './dashboard.css'
import { Link, Outlet } from 'react-router-dom'
function DashBoard() {
  return (
    <div>

    <div  className='main-dashboard'  >

<aside   className='aside' >

  <Link to={"/add-department"} className='linkBtn' > Add department</Link>
    <Link  to={"/list-department"} className='linkBtn' > List department</Link>
</aside>

<main  className='main' >
  <Outlet/>
</main>
    </div>
      
    </div>
  )
}

export default DashBoard
