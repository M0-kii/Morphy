'use client';

import { Methods } from '../utils/encodeDecode';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface Props {
  method: Methods;
  setMethod: (method: Methods) => void;
}

export default function MethodSelector({ method, setMethod }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full">
      {/* Dropdown Button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#1E1E1E]/60 px-5 py-3 text-sm font-medium text-white backdrop-blur-md shadow-lg hover:border-white/20 transition-all"
      >
        <span>{method}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={18} className="text-white/70" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-[#1E1E1E]/90 backdrop-blur-md shadow-2xl"
        >
          {Object.values(Methods).map((m) => (
            <li
              key={m}
              onClick={() => {
                setMethod(m);
                setIsOpen(false);
              }}
              className={`cursor-pointer px-5 py-3 text-sm text-white/90 hover:bg-white/10 hover:text-white transition-all ${
                m === method ? 'bg-white/5 text-white' : ''
              }`}
            >
              {m}
            </li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
