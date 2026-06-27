import { BrowserRouter, Routes, Route } from 'react-router';
import { AppProviders } from './contexts/AppProviders';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </AppProviders>
  );
}

export default App;
