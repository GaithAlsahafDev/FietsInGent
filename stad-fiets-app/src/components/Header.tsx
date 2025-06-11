// src/components/Header.tsx

type HeaderProps = {
  title: string;
};

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header
      className="p-4 mb-4 text-center"
      style={{
        backgroundColor: "var(--color-background)",
        color: "var(--color-link-active)",
      }}
    >
      <h1 className="text-2xl font-bold">{title}</h1>
    </header>
  );
};

export default Header;
