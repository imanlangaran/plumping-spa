import { HashRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AreaDetailPage } from './pages/AreaDetailPage';
import { NotFoundView } from './pages/NotFoundView';

export function AppRoutes() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/areas/:slug" element={<AreaDetailPage />} />
        <Route path="*" element={<NotFoundView />} />
      </Routes>
    </SiteLayout>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}

export default App;
