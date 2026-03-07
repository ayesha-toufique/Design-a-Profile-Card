import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const skills = [
    "UI/UX Design",
    "Front End Development",
    "HTML",
    "CSS",
    "Javascript",
    "React",
    "Bootstrap"
  ];

  return (
    <div className="min-h-screen bg-[#ecfdf5] flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[400px] bg-[#064e3b] rounded-[24px] overflow-hidden shadow-2xl"
      >
        {/* Top Section */}
        <div className="h-48 bg-white relative flex items-center justify-center">
          <div className="absolute -bottom-16 w-32 h-32 rounded-full border-4 border-[#064e3b] overflow-hidden bg-white shadow-lg">
            <img 
              src="https://picsum.photos/seed/forest/400/400" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-20 pb-10 px-8 flex flex-col items-center text-center">
          <h1 className="text-white text-2xl font-bold mb-4">Whiskers Whiskerton</h1>
          
          <div className="flex items-center gap-1 text-[#6ee7b7] text-xs font-bold uppercase tracking-widest mb-2">
            <MapPin size={14} strokeWidth={3} />
            <span>NEW YORK</span>
          </div>

          <p className="text-[#a7f3d0] text-[13px] mb-6 font-medium">
            UI/UX designer and front-end developer
          </p>

          <div className="flex gap-3 w-full mb-8">
            <button className="flex-1 py-3 px-4 bg-[#065f46] text-white rounded-md hover:bg-[#047857] transition-all text-sm font-semibold shadow-inner border border-[#064e3b]">
              Message
            </button>
            <button className="flex-1 py-3 px-4 bg-[#065f46] text-white rounded-md hover:bg-[#047857] transition-all text-sm font-semibold shadow-inner border border-[#064e3b]">
              Follow
            </button>
          </div>

          <div className="w-full border-t border-[#065f46] pt-6 text-left">
            <h2 className="text-[#6ee7b7] text-xs font-bold uppercase tracking-[0.2em] mb-4">Skills</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {skills.map((skill) => (
                <span 
                  key={skill} 
                  className="text-[#a7f3d0] text-[13px] font-medium hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

