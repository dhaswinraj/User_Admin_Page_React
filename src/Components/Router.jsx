import React from 'react'
import{Routes,Route} from 'react-router-dom'
import Login from './Login'
import AdminPage from './AdminPage'
import UserPage from './UserPage'
function Router() {
  return (
    <div>
    <Routes>
    <Route path='/' element={<Login/>}/>
    <Route path='/admin' element={<AdminPage/>}/>
    <Route path='/user' element={<UserPage/>}/>
    </Routes>
    
    
    
    
    </div>
  )
}

export default Router