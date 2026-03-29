import Home from './pages/Home'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Landing from './pages/Landing'
import Bookdetails from './pages/Bookdetails'
import Authordetails from './pages/Authordetails'
import EditProfile from './pages/EditProfile'
import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute"
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing/>} />
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route 
        path='/home' 
        element={
          <ProtectedRoute>
            <Home/>
          </ProtectedRoute>
        } />
        <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
             <Profile/>
          </ProtectedRoute>
        }/>

        <Route
        path="/edit-profile"
        element={
        <ProtectedRoute>
          <EditProfile/>
        </ProtectedRoute>
        }/>

        <Route path='/books/:id' 
        element={
        <ProtectedRoute>
          <Bookdetails/> 
        </ProtectedRoute>} />

        <Route path='/authors/:id' 
        element={
        <ProtectedRoute>
          <Authordetails/> 
        </ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App;