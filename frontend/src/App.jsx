import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'
import OrderPage from './pages/OrderPage'
import AdminPage from './pages/AdminPage'
import ProductPage from './pages/ProductPage'
import UserProfile from './pages/UserProfile'
import LoginPage from './pages/LoginPage'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Private from './pages/Private'
import Protected from './pages/Protected'
import PaymentPage from './pages/PaymentPage'
import ResultPage from './pages/ResultPage'

function App() {
  return (
    <>
   <Router>
    <Routes>
      <Route index path='/' element={<HomePage></HomePage>}/>
      <Route path='/auth' element={<LoginPage></LoginPage>}/>
      {/* private-routes */}
      
      <Route path='/profile' element={<Private> <UserProfile></UserProfile> </Private>}/>
      <Route path='/cart' element={<Private> <CartPage></CartPage> </Private>}/>
      <Route path='/pay' element={<Private> <PaymentPage></PaymentPage> </Private>}/>
      <Route path='/transaction' element={<Private> <ResultPage></ResultPage></Private>}/>

      

      {/* Protected-page */}

      <Route path='/order' element={<Private> <OrderPage></OrderPage></Private> }/>
      <Route path='/admin' element={<Protected allowedRole="admin"><AdminPage></AdminPage></Protected>}/>
      <Route path='/product' element={<Protected allowedRole="admin"><ProductPage></ProductPage></Protected>}/>




    </Routes>
   </Router>
    </>
  )
}

export default App