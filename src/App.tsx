import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Builds from './pages/Builds'
import Shipping from './pages/Shipping'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/Dashboard'
import AdminOrders from './pages/admin/Orders'
import AdminProducts from './pages/admin/Products'
import AdminCustomers from './pages/admin/Customers'
import AdminInventory from './pages/admin/Inventory'

function StoreFront({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/" element={<StoreFront><Home /></StoreFront>} />
          <Route path="/shop" element={<StoreFront><Shop /></StoreFront>} />
          <Route path="/builds" element={<StoreFront><Builds /></StoreFront>} />
          <Route path="/shipping" element={<StoreFront><Shipping /></StoreFront>} />
          <Route path="/cart" element={<StoreFront><Cart /></StoreFront>} />
          <Route path="/checkout" element={<StoreFront><Checkout /></StoreFront>} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="inventory" element={<AdminInventory />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}
