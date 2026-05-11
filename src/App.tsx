import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/home';
import Login from './pages/Login';
import TriageResult from './pages/TriageResult';
import Wallet from './pages/Wallet';
import Session from './pages/Session';
import SessionSummary from './pages/SessionSummary';
import Rating from './pages/Rating';
import Profile from './pages/Profile';
import History from './pages/History';
import ProviderDashboard from './pages/provider/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login — no layout */}
        <Route path="/login" element={<Login />} />

        {/* User-side routes with layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/triage" element={<TriageResult />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/session" element={<Session />} />
          <Route path="/session-summary" element={<SessionSummary />} />
          <Route path="/rating" element={<Rating />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<History />} />
          <Route path="/provider" element={<ProviderDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
