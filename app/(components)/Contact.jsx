import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { assets } from "@/assets/assets";
import { useState } from "react";
import { motion } from "motion/react";

export default function Contact() {
  const [result, setResult] = useState("");
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", process.env.NEXT_PUBLIC_ACCESS_KEY);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <section id="contact">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full px-[12%] py-10 scroll-mt-20 bg-[url(/footer-bg-color.png)] bg-no-repeat bg-center bg-[length:90%_auto] dark:bg-none"
      >
        <SectionTitle subTitle="Contact with me" title="Get in touch" />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center max-w-2x1 mx-auto mt-5 mb-12 font-ovo dark:text-white"
        >
          I'd love to hear from you! If you have any questions, comments, or
          feedback, please use the form below.
        </motion.p>
        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          onSubmit={onSubmit}
          className="max-w-2xl mx-auto"
        >
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] mt-10 mb-8 gap-6">
            <motion.input
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.6 }}
              type="text"
              placeholder="Enter your name"
              required
              className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white dark:text-gray-700"
              name="name"
            />
            <motion.input
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white dark:text-gray-700"
              name="email"
            />
          </div>
          <motion.textarea
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.3, delay: 0.6 }}
            rows={6}
            placeholder="Enter your message"
            required
            className="w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6 dark:text-gray-700"
            name="message"
          ></motion.textarea>
          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="cursor-pointer py-3 px-8 w-max flex items-center justify-center gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500 dark:border-white"
            type="submit"
          >
            Submit Now{" "}
            <Image
              src={assets.right_arrow_white}
              alt="direction arrow"
              className="w-4"
            />
          </motion.button>
          <p className="mt-4">{result}</p>
        </motion.form>
      </motion.div>
    </section>
  );
}
