import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import HomePage from './pages/HomePage';
import POSPage from './pages/POSPage';
import ProductsPage from './pages/ProductsPage';
import CustomersPage from './pages/CustomersPage';
import SettingsPage from './pages/SettingsPage';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/pos" element={<POSPage/>} />
          <Route path="/products" element={<ProductsPage/>} />
          <Route path="/customers" element={<CustomersPage/>} />
          <Route path="/settings" element={<SettingsPage/>} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
