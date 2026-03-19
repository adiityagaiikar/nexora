// src/App.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/layout/Navbar';
import CartDrawer from './components/layout/CartDrawer';
import Footer from './components/layout/Footer';

// Existing pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import About from './pages/About';
import Cart from './pages/Cart';

// New Phase-4 pages
import BrandStory from './pages/BrandStory';
import Compare from './pages/Compare';
import Support from './pages/Support';
import TrackOrder from './pages/TrackOrder';
import Environment from './pages/Environment';
import OrderHistory from './pages/OrderHistory';
import NotFound from './pages/NotFound';

function App() {
    return (
        <AuthProvider>
            <StoreProvider>
                <Router>
                    <div className="bg-white min-h-screen text-gray-900 font-sans antialiased">
                        <Toaster
                            position="top-right"
                            toastOptions={{
                                duration: 4000,
                                style: {
                                    borderRadius: '12px',
                                    border: '1px solid var(--color-gray-200)',
                                    background: 'var(--color-white)',
                                    color: 'var(--color-gray-900)',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    padding: '12px 16px',
                                    boxShadow: 'var(--shadow-medium)',
                                    maxWidth: '350px',
                                },
                                success: {
                                    iconTheme: {
                                        primary: 'var(--color-primary)',
                                        secondary: 'var(--color-white)',
                                    },
                                    style: {
                                        border: '1px solid var(--color-primary-100)',
                                        background: 'var(--color-primary-50)',
                                    },
                                },
                                error: {
                                    style: {
                                        border: '1px solid var(--color-error-200)',
                                        background: 'var(--color-error-50)',
                                        color: 'var(--color-error-900)',
                                    },
                                    iconTheme: {
                                        primary: 'var(--color-error-500)',
                                        secondary: 'var(--color-white)',
                                    },
                                },
                                loading: {
                                    style: {
                                        border: '1px solid var(--color-gray-200)',
                                        background: 'var(--color-gray-50)',
                                    },
                                },
                            }}
                        />
                        <Navbar />
                        <CartDrawer />
                        <main>
                            <Routes>
                                {/* Core */}
                                <Route path="/" element={<Home />} />
                                <Route path="/catalog" element={<Catalog />} />
                                <Route path="/product/:id" element={<ProductDetails />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/profile" element={<Profile />} />
                                <Route path="/admin" element={<AdminDashboard />} />
                                <Route path="/about" element={<About />} />

                                {/* New Phase-4 */}
                                <Route path="/brand-story" element={<BrandStory />} />
                                <Route path="/compare" element={<Compare />} />
                                <Route path="/support" element={<Support />} />
                                <Route path="/track-order" element={<TrackOrder />} />
                                <Route path="/environment" element={<Environment />} />
                                <Route path="/orders" element={<OrderHistory />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </Router>
            </StoreProvider>
        </AuthProvider>
    );
}

export default App;