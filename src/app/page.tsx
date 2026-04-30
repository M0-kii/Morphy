'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import ComparisonBox from './components/ComparisonBox';
import {
  FiLock,
  FiShuffle,
  FiCode,
  FiRotateCw,
  FiLink,
  FiHash,
  FiZap,
  FiKey,
  FiArrowRight,
} from 'react-icons/fi';

export default function Home() {
  const pathname = usePathname();
  const originalText = 'This is your original message.';
  const encodedText = 'VGhpcyBpcyB5b3VyIG9yaWdpbmFsIG1lc3NhZ2Uu';

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen p-6 overflow-hidden bg-gradient-to-b from-black via-gray-700 to-white/10"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 blur-[150px] bg-gradient-to-r from-black/30 via-gray-500/20 to-white/20"></div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="text-center py-28">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-7xl font-extrabold mb-4 bg-gradient-to-r from-black/80 via-gray-400 to-white/80 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
          >
            Morphy
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-2xl mb-10 text-[#F5F5F5]/80"
          >
            Transform your messages with beauty and precision.
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex justify-center gap-6 flex-wrap"
          >
            <Link href="/encode">
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                className="relative px-6 py-3 rounded-xl text-lg text-white font-medium
                           bg-white/10 backdrop-blur-md border border-white/20
                           shadow-[0_0_15px_rgba(255,255,255,0.1)]
                           hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]
                           overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FiLock /> Start Encoding
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out"></span>
              </motion.button>
            </Link>
            <Link href="/decode">
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                className="relative px-6 py-3 rounded-xl text-lg text-white font-medium
                           bg-white/10 backdrop-blur-md border border-white/20
                           shadow-[0_0_15px_rgba(255,255,255,0.1)]
                           hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]
                           overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FiKey /> Start Decoding
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out"></span>
              </motion.button>
            </Link>
          </motion.div>
        </section>

        {/* Comparison Section */}
        <section className="max-w-4xl mx-auto my-20">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-8 text-[#F5F5F5] text-center"
          >
            See It in Action
          </motion.h2>
          <ComparisonBox original={originalText} transformed={encodedText} />
        </section>

        {/* About Section */}
        <section className="max-w-5xl mx-auto my-20 glass rounded-2xl p-8 bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-6 text-[#F5F5F5]"
          >
            About Morphy
          </motion.h2>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-10 text-[#F5F5F5]/70 leading-relaxed"
          >
            Morphy is a beautifully crafted client-side tool for encoding and decoding messages with style. 
            Featuring techniques like Base64, Caesar Cipher, Hexadecimal, Reverse String, URL Encoding, Binary, ASCII, Morse Code, ROT47, Atbash Cipher, and Vigenère Cipher — 
            all processed securely in your browser with elegance and speed.
          </motion.p>

          {/* Method Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <FiLock />, title: 'Base64', desc: 'Encodes text into Base64 format, ideal for data transmission.' },
              { icon: <FiShuffle />, title: 'Caesar Cipher', desc: 'Shifts letters by 13 positions. Symmetric and simple.' },
              { icon: <FiCode />, title: 'Hexadecimal', desc: 'Converts text into hexadecimal representation.' },
              { icon: <FiRotateCw />, title: 'Reverse String', desc: 'Reverses characters in your message instantly.' },
              { icon: <FiLink />, title: 'URL Encoding', desc: 'Safely encodes text for use in web addresses.' },
              { icon: <FiHash />, title: 'ASCII', desc: 'Represents text using ASCII decimal codes.' },
              { icon: <FiZap />, title: 'Morse Code', desc: 'Transforms messages into dots and dashes.' },
              { icon: <FiRotateCw />, title: 'ROT47', desc: 'Shifts printable characters by 47 positions.' },
              { icon: <FiArrowRight />, title: 'Atbash Cipher', desc: 'Flips the alphabet for encoding and decoding.' },
              { icon: <FiKey />, title: 'Vigenère Cipher', desc: 'Uses a keyword for elegant letter-shifting encryption.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.04 }}
                className="relative p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md 
                           shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]
                           transition-all duration-300"
              >
                <h3 className="flex items-center gap-2 text-xl font-semibold text-white mb-2">
                  {item.icon} {item.title}
                </h3>
                <p className="text-[#F5F5F5]/70 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 2 }}
            className="text-center mt-12"
          >
            <Link href="/encode">
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                className="relative px-8 py-3 rounded-xl text-lg text-white font-medium
                           bg-white/10 backdrop-blur-md border border-white/20
                           shadow-[0_0_20px_rgba(255,255,255,0.1)]
                           hover:shadow-[0_0_35px_rgba(255,255,255,0.3)]
                           overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FiArrowRight /> Get Started Now
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out"></span>
              </motion.button>
            </Link>
          </motion.div>
        </section>
      </div>
    </motion.div>
  );
}
