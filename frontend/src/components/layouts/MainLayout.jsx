import Navbar from '../fragments/navigation/Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col">
      <Navbar />
      <main className="mt-16 px-[5%]">{children}</main>
    </div>
  );
};

export default MainLayout;
