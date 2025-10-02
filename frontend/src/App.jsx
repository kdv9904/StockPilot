import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home.jsx';
import Root from './components/Root.jsx';
import Login from './pages/Login.jsx';
import ForgetPassword from './pages/ForgetPassword.jsx';
import Signup from './pages/Signup.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import Categories from './components/Categories.jsx';
import Suppliers from './components/Suppliers';
import Products from './components/Products.jsx';
import User from './components/User.jsx';
import Profile from './components/Profile.jsx';
import Logout from './pages/Logout.jsx';
import AdminSummary from './pages/admin/AdminSummary.jsx';
import AdminOrders from './pages/admin/AdminOrders.jsx';
import Reports from './pages/admin/Reports.jsx';
import Notifications from './pages/admin/Notifications.jsx';
import CustomerProduct from './components/CustomerProduct';
import Orders from './components/Orders.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Root/>} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>} />
<Route path='/admin/dashboard' element={<Dashboard/>}>
  <Route index element={<AdminSummary />} /> 
  <Route path='orders' element={<AdminOrders />} />
  <Route path='reports' element={<Reports />} />
  <Route path='notifications' element={<Notifications />} />
  <Route path='categories' element={<Categories/>} />
  <Route path='products' element={<Products/>} />
  <Route path='Users' element={<User/>} />
  <Route path='suppliers' element={<Suppliers/>} />
  <Route path='profile' element={<Profile/>}/>
  <Route path='logout' element={<Logout/>}/>
</Route>
        <Route path='/customer/dashboard' element={<Dashboard/>}>
           <Route index element={<Orders/>}></Route>   
           <Route path='products' element={<CustomerProduct/>}/>
           <Route path='logout' element={<Logout/>}/>
           <Route path='profile' element={<Profile/>}/>
        </Route>
        <Route path='/forgot-password' element={<ForgetPassword/>} />
        <Route path='/signup' element={<Signup/>}/>
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="/resetpassword/:resetToken" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
