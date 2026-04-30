'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { encode } from '../utils/encodeDecode';
import { Methods } from '../utils/methods';
import MethodSelector from '../components/MethodSelector';
import { Copy, Download, Play } from 'lucide-react';

export default function EncodePage() {
  const pathname = usePathname();
  const [input, setInput] = useState('');
  const [method, setMethod] = useState<Methods>(Methods.Base64);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleEncode = () => {
    try {
      const result = encode(method, input);
      setOutput(result);
      setError('');
    } catch {
      setError('Encoding failed. Please check your input.');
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
    a.download = `encoded_${method}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium 
                 border border-white/20 bg-white/10 backdrop-blur-md overflow-hidden shadow-md
                 hover:border-white/30 transition-all duration-300"
    >
      {/* Light Sweep Animation */}
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      <Icon size={18} className="text-white/80" />
      <span className="relative z-10">{label}</span>
    </motion.button>
  );

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto px-6 pt-32 pb-16"
    >
      <div className="glass p-8 rounded-2xl shadow-xl backdrop-blur-lg border border-white/10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-6 text-[#F5F5F5]"
        >
          Encode Message
        </motion.h1>

        <motion.textarea
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full p-4 bg-[#171717]/50 rounded-lg mb-4 text-[#F5F5F5] border border-[#F5F5F5]/20 placeholder:text-[#F5F5F5]/50 focus:ring-2 focus:ring-[#F5F5F5]/30 outline-none transition"
          rows={6}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to encode"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <MethodSelector method={method} setMethod={setMethod} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap gap-4 mt-6"
        >
          <GlassButton icon={Play} label="Encode" onClick={handleEncode} />

          {output && (
            <>
              <GlassButton icon={Copy} label="Copy" onClick={handleCopy} />
              <GlassButton icon={Download} label="Download" onClick={handleDownload} />
            </>
          )}
        </motion.div>

        {output && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-6"
          >
            <textarea
              className="w-full p-4 bg-[#171717]/50 rounded-lg mb-4 text-[#F5F5F5] border border-[#F5F5F5]/20 focus:ring-2 focus:ring-[#F5F5F5]/30 outline-none transition"
              rows={6}
              value={output}
              readOnly
            />
          </motion.div>
        )}

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-red-400 mt-4 text-sm"
          >
            {error}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
