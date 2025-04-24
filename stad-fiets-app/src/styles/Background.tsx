const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute w-full h-full bg-gradient-to-tr from-blue-200 via-purple-200 to-pink-200 animate-gradient blur-3xl opacity-50" />
      <div className="absolute w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-40 pointer-events-none" />
    </div>
  );
};

export default Background;
