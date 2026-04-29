import { motion } from "framer-motion";

export default function ProductCard({ product, add }) {
  return (
    <motion.div className="card" whileHover={{ scale: 1.05 }}>
      <img src={product.image} width="100%" />
      <h3>{product.name}</h3>
      <p>{product.price} ₸</p>

      <motion.button whileTap={{ scale: 0.9 }} onClick={() => add(product)}>
        Add
      </motion.button>
    </motion.div>
  );
}