const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">
      
      <div className="
        bg-white/5 backdrop-blur-2xl border border-white/10
        rounded-3xl p-10 w-full max-w-md
        animate-fadeIn
      ">

        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Welcome Back 👋
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-3 rounded-xl bg-black/40 border border-gray-700 text-white outline-none focus:border-cyan-400"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 px-4 py-3 rounded-xl bg-black/40 border border-gray-700 text-white outline-none focus:border-cyan-400"
        />

        <button className="
          w-full py-3 rounded-xl bg-cyan-500
          hover:bg-cyan-600 transition font-semibold
        ">
          Login
        </button>

        <p className="text-gray-400 text-sm mt-4 text-center">
          Don't have an account?
          <span className="text-cyan-400 cursor-pointer ml-1">
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;
