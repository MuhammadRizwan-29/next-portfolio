import { motion } from "motion/react";

export default function SectionTitle({ subTitle, title }) {
  return (
    <>
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mb-2 text-lg font-ovo dark:text-white"
      >
        {subTitle}
      </motion.h4>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center text-5xl font-ovo dark:text-white"
      >
        {title}
      </motion.h2>
    </>
  );
}
