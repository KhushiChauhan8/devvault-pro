import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-black/60 backdrop-blur-lg text-white px-8 py-4 flex justify-between items-center z-50">
      
      <h1 className="text-2xl font-bold text-cyan-400">DevVault Pro</h1>

      <div className="space-x-6 text-sm">
        <Link className="hover:text-cyan-400 transition" to="/">Home</Link>
        <Link className="hover:text-cyan-400 transition" to="/projects">Projects</Link>
        <Link className="hover:text-cyan-400 transition" to="/login">Login</Link>
        <Link className="hover:text-cyan-400 transition" to="/signup">Signup</Link>
        <Link className="hover:text-cyan-400 transition" to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
};

export default Navbar;
