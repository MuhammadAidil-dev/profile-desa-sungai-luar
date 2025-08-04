import Navbar from '../fragments/navigation/Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col">
      <Navbar />
      <div className="w-full h-screen relative">
        <img
          src="/public/desa.jpg"
          alt="desa sungai luar"
          className="w-full object-cover h-screen"
        />
        <div className="bg-black/55 absolute inset-0 w-full h-screen flex justify-center items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Desa Sungai Luar
            </h2>
            <button className="text-white cursor-pointer font-semibold text-sm bg-primary w-32 py-2 px-4 rounded-sm mx-auto hover:bg-hover transition-colors">
              Jelajahi
            </button>
          </div>
        </div>
      </div>
      <main className="mt-8 md:mt-12 px-[5%]">{children}</main>
    </div>
  );
};

export default MainLayout;
