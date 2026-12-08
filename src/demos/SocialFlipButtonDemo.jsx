import SocialFlipButton from "../components/ui/SocialFlipButton";

export function SocialFlipButtonDemo() {
  return (
    <div className="flex flex-col items-center justify-center gap-12 p-8">
      <div className="text-center space-y-4">
        <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 mb-4 tracking-tight animate-pulse">
          Connect With Me
        </h1>
        <p className="text-white/80 text-xl font-light">
          Hover over the letters to reveal social media links ✨
        </p>
      </div>

      <div className="transform transition-all duration-500 hover:scale-110 hover:rotate-1">
        <SocialFlipButton />
      </div>

      <div className="text-center mt-6">
        <p className="text-white/60 text-base font-medium">
          👆 Click on any icon to visit my profile
        </p>
      </div>
    </div>
  );
}
