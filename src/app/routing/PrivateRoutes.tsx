import { lazy, FC, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { MasterLayout } from '../../_metronic/layout/MasterLayout';
import TopBarProgress from 'react-topbar-progress-indicator';
import { getCSSVariableValue } from '../../_metronic/assets/ts/_utils';
import { RouteMapper } from './RouteMapper/RouteMapper';
import { COLORS } from '../../_metronic/partials/layout/theme-mode/styled/constants';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '../modules/auth';
import { handleRouteToProfileInfo } from '../utils/GeneralFuncs';

const Home = lazy(() => import('../../app/pages/Home/Home.tsx'));


const primaryColor = getCSSVariableValue('--bs-primary') || COLORS.PRIMARY.MAIN;

TopBarProgress.config({
  barColors: {
    '0': primaryColor,
    '1.0': primaryColor,
  },
  barThickness: 3,
  shadowBlur: 5,
});

// Fallback loading component
const LoadingFallback: FC = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
    <TopBarProgress />
  </div>
);

const PrivateRoutes = () => {
  const { currentUser } = useAuth();

  return (
    <Routes>
      <Route element={<MasterLayout />}>
        {/* Redirect to Home after success login/registartion */}
        <Route path="auth/*" element={<Navigate to={handleRouteToProfileInfo(currentUser)} />} />

        {/* Home route */}
        <Route
          path={RouteMapper.Home.path}
          element={
            <Suspense fallback={<LoadingFallback />}>
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            </Suspense>
          }
        />

       
  
       



       
       
        <Route path="*" element={<Navigate to="/error/404" />} />
      </Route>
    </Routes>
  );
};

export { PrivateRoutes };
