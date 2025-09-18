import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";

export default function Footer({ isDarkMode }) {
  return (
    <footer>
      <div className="mt-20 text-center">
        <Image
          src={isDarkMode ? assets.logo_dark : assets.logo}
          alt="Footer Logo"
          className="w-36 mx-auto mb-2"
        />
        <div className="w-max flex items-center gap-2 mx-auto dark:text-white">
          <Image
            src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon}
            alt="mail icon"
            className="w-6"
          />
          <Link href="mailto:query@portfolio.com">query@portfolio.com</Link>
        </div>
      </div>
      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6 dark:text-white">
        <p>&copy; 2025 William Mark. All rights reserved.</p>
        <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0 dark:text-white">
          <li>
            <a href="https://github.com/" target="_blank">
              Github
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://x.com/" target="_blank">
              X (formally Twitter)
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
