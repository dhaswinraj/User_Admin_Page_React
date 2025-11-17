import React from 'react'
import{Routes,Route} from 'react-router-dom'
import Login from './Login'
import AdminPage from './AdminPage'
import UserPage from './UserPage'
import PrivateRoutes from './PrivateRoutes'


function Router() {
  return (
    <div>
    <Routes>
    <Route path='/' element={<Login/>}/>
    <Route path='/admin' element={<PrivateRoutes><AdminPage/></PrivateRoutes>}/>
    <Route path='/user' element={<PrivateRoutes><UserPage/></PrivateRoutes>}/>
    
    
    </Routes>
    
    
    
    
    </div>
  )
}
import { Route } from 'react-router-dom'

export default Router