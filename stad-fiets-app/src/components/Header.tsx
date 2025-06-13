interface HeaderProps  {
  title: string;
};

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="p-4 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center">{title}</h1>
    </header>
  );
};

export default Header;
