import New from './components/New'
import Getuser from './components/Getuser'
import { Route, Routes, BrowserRouter,  } from "react-router";
import Home from './pages/Home';
import Edit from './components/Edit';
import Login from './pages/Login';
import { AuthProvider, useAuth } from './contex/Authcontex';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Profile from './pages/Profile';

const App = () => {
  return (

    <AuthProvider>
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route index element={ <ProtectedRoute><Home /></ProtectedRoute> } />
        <Route path="register" element={< New/>} />
        <Route path="user" element={<Getuser />} />

        <Route path="edituser/:id" element={ <ProtectedRoute><Edit /></ProtectedRoute> }/>
      
        <Route path="Login" element={<Login />} />     
        <Route path="profile" element={ <ProtectedRoute><Profile /></ProtectedRoute> } />    


      </Routes>
   </BrowserRouter>
 </AuthProvider>

  )
}

export default App
