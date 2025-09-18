import { assets, serviceData } from "@/assets/assets";
import SectionTitle from "./SectionTitle";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export default function Services() {
  return (
    <section id="services">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full px-[12%] py-10 scroll-mt-20"
      >
        <SectionTitle subTitle="What I Offer" title="My Services" />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center max-w-2x1 mb-12 mt-5 mx-auto font-ovo dark:text-white"
        >
          I am a frontend developer from California, USA with 10 years of
          experience in multiple companies like Microsoft, Tesla and Apple.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 my-10"
        >
          {serviceData.map(({ icon, title, description, link }, index) => {
            return (
              <motion.div
                whileHover={{ scale: 1.05 }}
                key={index}
                className="border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-light-hover hover:-translate-y-1 duration-500 dark:hover:shadow-white"
              >
                <Image src={icon} alt={title} className="w-10" />
                <h3 className="text-xl my-4 text-gray-700 dark:text-white">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 leading-5 dark:text-white">
                  {description}
                </p>
                <Link
                  href={link}
                  className="flex items-center gap-2 text-sm mt-5 dark:text-white"
                >
                  Read more
                  <Image
                    src={assets.right_arrow}
                    alt="read more icon"
                    className="w-4"
                  />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
