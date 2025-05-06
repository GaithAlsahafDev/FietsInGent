// src/components/Header.tsx

type HeaderProps = {
  title: string;
};

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-white shadow-sm p-4 mb-4">
      <h1 className="text-2xl font-bold text-gray-800 text-center">{title}</h1>
    </header>
  );
};

export default Header;
