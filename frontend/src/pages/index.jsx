import MainLayout from '../components/layouts/MainLayout';
import HomePage from './HomePage';
import UmkmPage from './UmkmPage';

const LandingPage = () => {
  return (
    <MainLayout>
      <HomePage />
      <UmkmPage />
    </MainLayout>
  );
};

export default LandingPage;
