import Footer from '../fragments/navigation/Footer';
import Navbar from '../fragments/navigation/Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
