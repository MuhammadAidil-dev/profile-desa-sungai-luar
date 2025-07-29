const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col">
      <header>
        <nav>logo</nav>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
