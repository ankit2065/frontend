import New from './components/New.jsx'
import Getuser from './components/Getuser.jsx'
import { Route, Routes, BrowserRouter,  } from "react-router";
import Home from './pages/Home.jsx';
import Edit from './components/Edit.jsx';
import Login from './pages/Login.jsx';
import { AuthProvider } from './contex/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Navbar from './components/Navbar.jsx';
import Profile from './pages/Profile.jsx';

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
