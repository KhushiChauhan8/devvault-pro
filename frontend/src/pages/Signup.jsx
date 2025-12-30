const Signup = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black  flex items-center justify-center px-4">
      
      <div className="
        bg-white/5 backdrop-blur-xl border border-white/10
        rounded-3xl p-10 w-full max-w-md
        animate-fadeIn
      ">

        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Create Account ✨
        </h2>

        <input placeholder="Name" className="input" />
        <input placeholder="Email" className="input" />
        <input placeholder="Password" className="input" />

        <button className="
          w-full py-3 rounded-xl bg-cyan-500
          hover:bg-cyan-600 transition font-semibold
        ">
          Sign Up
        </button>

      </div>
    </div>
  );
};

export default Signup;
