'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { VscHome, VscCode, VscRefresh } from 'react-icons/vsc';
import { usePathname } from 'next/navigation';

// Define your refined color scheme
const accentColor = '#FFFFFF'; // White for the underline and active states
const backgroundColor = '#121212'; // Even darker background
const backgroundGradientStart = '#1a1a1a';
const backgroundGradientEnd = '#101010';
const foregroundColor = '#E0E0E0'; // Soft light text
const inactiveColor = '#A0A0A0'; // Softer grey for inactive items

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: <VscHome size={20} /> },
    { name: 'Encode', href: '/encode', icon: <VscCode size={20} /> },
    { name: 'Decode', href: '/decode', icon: <VscRefresh size={20} /> },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 py-4 px-8
                 bg-gradient-to-b from-[${backgroundGradientStart}] to-[${backgroundGradientEnd}]/80
                 backdrop-blur-xl
                 border-b border-[${foregroundColor}]/5
                 flex items-center justify-between transition-colors duration-300`}
    >
      {/* Logo Area */}
      <Link href="/" aria-label="Go to Home page">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, type: 'spring', damping: 15 }}
          className="flex items-center gap-3 group"
        >
          <Image src="/favicon.svg" alt="Morphy Logo" width={32} height={32} />
          <span
            className={`text-xl font-extrabold tracking-wider
                       text-[${foregroundColor}] transition-colors duration-300
                       group-hover:text-[${accentColor}]`}
          >
            MORPHY
          </span>
        </motion.div>
      </Link>

      {/* Navigation */}
      <nav className="flex items-center gap-7">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                className={`relative flex items-center gap-2 font-medium p-2 rounded-lg
                          transition-all duration-300 ease-out cursor-pointer
                          ${isActive
                            ? `text-[${accentColor}] drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]` // White text with subtle glow
                            : `text-[${inactiveColor}] hover:text-[${foregroundColor}]` // Softer inactive text
                          }`}
                whileHover={{ y: -2, scale: 1.03 }} // More noticeable but smooth lift
                whileTap={{ scale: 0.97 }}
              >
                <span className={`flex items-center gap-2 ${isActive ? '' : 'opacity-70'}`}> {/* Dim inactive icon */}
                  {item.icon}
                  <span>{item.name}</span>
                </span>

                {/* Animated Active/Hover Underline Indicator */}
                <AnimatePresence>
                  {isActive && ( // Only show if active
                    <motion.span
                      className={`absolute -bottom-1 left-0 right-0 h-[3px] mx-auto w-full
                                bg-[${accentColor}] rounded-full`} // White underline
                      layoutId="nav-underline"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}