const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center px-6">
      
      <div className="text-center max-w-3xl animate-fadeIn">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Manage Your <span className="text-cyan-400">Developer Projects</span>  
          <br /> Like a Pro 🚀
        </h1>

        <p className="text-gray-400 text-lg mb-8">
          DevVault Pro helps you track, manage, and showcase your development
          projects with a powerful dashboard and clean UI.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 transition rounded-lg font-semibold">
            Get Started
          </button>
          <button className="px-6 py-3 border border-gray-600 hover:border-cyan-400 transition rounded-lg">
            View Projects
          </button>
        </div>
      </div>

    </div>
  );
};

export default Home;
