import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaEnvelope,
  FaDiscord,
} from "react-icons/fa";

const defaultItems = [
  { letter: "C", icon: <FaGithub />, label: "Github", href: "#" },
  { letter: "O", icon: <FaTwitter />, label: "Twitter", href: "#" },
  { letter: "N", icon: <FaLinkedin />, label: "LinkedIn", href: "#" },
  { letter: "T", icon: <FaInstagram />, label: "Instagram", href: "#" },
  { letter: "A", icon: <FaFacebook />, label: "Facebook", href: "#" },
  { letter: "C", icon: <FaEnvelope />, label: "Email", href: "#" },
  { letter: "T", icon: <FaDiscord />, label: "Discord", href: "#" },
];

function SocialFlipNode({
  item,
  index,
  isHovered,
  tooltipIndex,
  setTooltipIndex,
}) {
  return (
    <div
      className="relative h-16 w-16 cursor-pointer transition-transform duration-300 hover:-translate-y-2"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setTooltipIndex(index)}
      onMouseLeave={() => setTooltipIndex(null)}
    >
      <AnimatePresence>
        {isHovered && tooltipIndex === index && (
          <Motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -60, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="absolute left-1/2 -translate-x-1/2 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 px-4 py-2 text-sm text-white shadow-[0_0_20px_rgba(168,85,247,0.6)] font-semibold border border-white/20"
          >
            {item.label}
          </Motion.div>
        )}
      </AnimatePresence>

      <Motion.div
        className="relative h-full w-full"
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{ duration: 0.7, delay: index * 0.1, type: "spring" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-white via-purple-100 to-pink-100 font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-600 to-pink-600 text-3xl shadow-[0_8px_20px_rgba(0,0,0,0.3)] border-2 border-white/50"
          style={{ backfaceVisibility: "hidden" }}
        >
          {item.letter}
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-purple-600 to-cyan-500 text-white shadow-[0_0_30px_rgba(168,85,247,0.8)] text-2xl border-2 border-white/30"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {item.icon}
        </div>
      </Motion.div>
    </div>
  );
}

export default function SocialFlipButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipIndex, setTooltipIndex] = useState(null);

  return (
    <div
      className="flex flex-row gap-4 rounded-3xl border-2 border-white/30 p-8 bg-gradient-to-r from-white/20 via-white/10 to-white/20 backdrop-blur-lg shadow-[0_0_40px_rgba(139,92,246,0.5)] hover:shadow-[0_0_60px_rgba(139,92,246,0.8)] transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setTooltipIndex(null);
      }}
    >
      {defaultItems.map((item, index) => (
        <SocialFlipNode
          key={index}
          item={item}
          index={index}
          isHovered={isHovered}
          tooltipIndex={tooltipIndex}
          setTooltipIndex={setTooltipIndex}
        />
      ))}
    </div>
  );
}
