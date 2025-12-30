import { motion } from "framer-motion";

const StatCard = ({ title, value }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl"
    >
      <p className="text-gray-400 text-sm mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-cyan-400">{value}</h3>
    </motion.div>
  );
};

export default StatCard;
