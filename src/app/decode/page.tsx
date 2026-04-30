'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { decode, Methods } from '../utils/encodeDecode';
import MethodSelector from '../components/MethodSelector';
import { Play, Copy, Download } from 'lucide-react';

export default function DecodePage() {
  const pathname = usePathname();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [method, setMethod] = useState<Methods>(Methods.Base64);
  const [error, setError] = useState('');

  // Glass button with hover sweep + iOS tap glow
  const GlassButton = ({
    icon: Icon,
    label,
    onClick,
  }: {
    icon: any;
    label: string;
    onClick: () => void;
  }) => (
    <motion.button
      whileTap={{ scale: 0.96, boxShadow: '0 0 25px rgba(255,255,255,0.1)' }}
      transition={{ type: 'spring', stiffness: 600, damping: 28 }}
      className="relative flex items-center gap-3 px-5 py-3 rounded-xl text-white font-medium
                 border border-white/20 bg-white/8 backdrop-blur-md overflow-hidden shadow-md
                 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all duration-200"
      onClick={onClick}
    >
      {/* Hover light sweep */}
      <motion.span
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-110%' }}
        whileHover={{ x: '110%' }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        style={{ transform: 'translateX(-110%)' }}
      />
      <Icon size={16} className="relative z-10 text-white/85" />
      <span className="relative z-10">{label}</span>
    </motion.button>
  );

  const handleDecode = () => {
    try {
      const result = decode(method, input.trim());
      setOutput(result);
      setError('');
    } catch {
      setError('Decoding failed. Please check your input.');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `decoded_${method}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.45 }}
      className="max-w-2xl mx-auto px-6 pt-32 pb-16"
    >
      <div className="glass p-8 rounded-2xl shadow-xl backdrop-blur-lg border border-white/10">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-4xl font-bold mb-6 text-[#F5F5F5]"
        >
          Decode Message
        </motion.h1>

        <motion.textarea
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="w-full p-4 bg-[#171717]/50 rounded-lg mb-4 text-[#F5F5F5] border border-[#F5F5F5]/20
                     placeholder:text-[#F5F5F5]/50 focus:ring-2 focus:ring-[#F5F5F5]/30 outline-none transition"
          rows={6}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to decode"
        />

        {/* Method Selector */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mb-4"
        >
          <MethodSelector method={method} setMethod={setMethod} />
        </motion.div>

        {/* Decode Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="flex gap-4"
        >
          <GlassButton icon={Play} label="Decode" onClick={handleDecode} />
        </motion.div>

        {output && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="mt-6"
          >
            <textarea
              className="w-full p-4 bg-[#171717]/50 rounded-lg mb-4 text-[#F5F5F5] border border-[#F5F5F5]/20
                         placeholder:text-[#F5F5F5]/50 focus:ring-2 focus:ring-[#F5F5F5]/30 outline-none transition"
              rows={6}
              value={output}
              readOnly
            />

            <div className="flex flex-wrap gap-4">
              <GlassButton icon={Copy} label="Copy" onClick={handleCopy} />
              <GlassButton icon={Download} label="Download" onClick={handleDownload} />
            </div>
          </motion.div>
        )}

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="text-red-400 mt-4 text-sm"
          >
            {error}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
