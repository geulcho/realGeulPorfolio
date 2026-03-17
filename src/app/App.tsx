import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Mail, Code2, Brain, Gamepad2, BookOpen, Sun, Moon, Target, MessageSquare, Send } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import { ThemeProvider, useTheme } from './components/ThemeProvider';

interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

interface GuestbookEntry {
  id: number;
  name: string;
  message: string;
  timestamp: string;
  emoji: string;
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/10 dark:bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-6 h-6 text-yellow-300" />
      ) : (
        <Moon className="w-6 h-6 text-slate-700" />
      )}
    </motion.button>
  );
}

function PortfolioContent() {
  const [clicks, setClicks] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [achievementsUnlocked, setAchievementsUnlocked] = useState<Set<number>>(new Set());
  const { theme } = useTheme();

  const emojis = ['🖱️', '⚙️', '🧠', '🎮', '💻', '✨'];
  
  const profileEmojis = ['🧠', '💻', '🎮', '🎬', '📚', '💜', '⭐', '🌟', '🚀', '🎯', '✨'];
  const [currentProfileEmoji, setCurrentProfileEmoji] = useState(profileEmojis[0]);

  // Guestbook state
  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>([
    {
      id: 1,
      name: 'Elon Musk',
      message: '비밀 덧글입니다.',
      timestamp: '2026-03-15',
      emoji: '🚀',
    },
    {
      id: 2,
      name: 'Donald Trump',
      message: '퍼가요~',
      timestamp: '2026-03-16',
      emoji: '👍',
    },
  ]);
  const [newEntry, setNewEntry] = useState({ name: '', message: '' });

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.name.trim() || !newEntry.message.trim()) {
      toast.error('이름과 메시지를 모두 입력해주세요!');
      return;
    }

    const emojis = ['😊', '🎉', '💯', '✨', '🌟', '💜', '🔥', '👏', '🎯', '💪'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    const entry: GuestbookEntry = {
      id: Date.now(),
      name: newEntry.name,
      message: newEntry.message,
      timestamp: new Date().toISOString().split('T')[0],
      emoji: randomEmoji,
    };

    setGuestbookEntries([entry, ...guestbookEntries]);
    setNewEntry({ name: '', message: '' });
    toast.success('방명록에 메시지가 추가되었습니다! ✨');
  };

  const achievements = [
    { count: 10, message: '10번 클릭을 축하드립니다' },
    { count: 50, message: '앞으로 절반!' },
    { count: 100, message: '당신의 끈기에 박수!' },
  ];

  useEffect(() => {
    achievements.forEach((achievement) => {
      if (clicks === achievement.count && !achievementsUnlocked.has(achievement.count)) {
        toast.success(achievement.message, {
          duration: 5000,
        });
        setAchievementsUnlocked(prev => new Set(prev).add(achievement.count));
      }
    });
  }, [clicks, achievementsUnlocked]);

  const handleProfileClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (clicks >= 100) return; // 100번 이후 클릭 불가
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x,
      y,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    };

    setParticles((prev) => [...prev, newParticle]);
    setClicks((prev) => prev + 1);
    
    // 프로필 이모지 랜덤 변경
    const newEmoji = profileEmojis[Math.floor(Math.random() * profileEmojis.length)];
    setCurrentProfileEmoji(newEmoji);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      <Toaster position="bottom-center" theme={theme} />
      <ThemeToggle />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Profile Image with Click Counter */}
            <div className="relative inline-block mb-8">
              <motion.div
                className="relative w-48 h-48 mx-auto cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleProfileClick}
              >
                <div className={`absolute inset-0 rounded-full ${clicks >= 100 ? 'bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 opacity-90' : 'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-75'} blur-xl animate-pulse`}></div>
                {clicks >= 100 && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 opacity-50 blur-2xl animate-pulse"></div>
                )}
                <div className={`relative w-full h-full rounded-full flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900 border-4 ${clicks >= 100 ? 'border-yellow-400 shadow-[0_0_40px_rgba(251,191,36,0.8)]' : 'border-white/20 dark:border-white/20'} shadow-2xl`}>
                  <motion.span 
                    key={currentProfileEmoji}
                    className="text-8xl"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    {currentProfileEmoji}
                  </motion.span>
                </div>
                
                {/* Click Particles */}
                <AnimatePresence>
                  {particles.map((particle) => (
                    <motion.div
                      key={particle.id}
                      initial={{ opacity: 1, scale: 1, x: particle.x, y: particle.y }}
                      animate={{ opacity: 0, scale: 2, y: particle.y - 100 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1 }}
                      className="absolute text-2xl pointer-events-none"
                      style={{ left: 0, top: 0 }}
                    >
                      {particle.emoji}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Click Counter */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-full shadow-lg"
              >
                <span className="text-sm font-semibold text-white">🖱️ Clicks: {clicks}</span>
              </motion.div>
            </div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              권혁준
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-cyan-600 dark:text-cyan-300 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Geulcho
            </motion.p>

            <motion.p
              className="text-lg md:text-xl text-slate-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              뇌인지과학과 컴퓨터공학을 중심으로,<br />
              데이터와 게임을 통해 세상을 그리는 개발자입니다.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="flex gap-6 justify-center mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="https://github.com/geulcho"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 rounded-full transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="mailto:geulcho@gmail.com"
                className="p-4 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 rounded-full transition-colors"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail className="w-6 h-6" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-slate-400 dark:border-white/30 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-1.5 bg-slate-700 dark:bg-white rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      </section>

      {/* About Me Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            관심사
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: <Brain className="w-8 h-8" />,
                emoji: '🧠',
                title: '뇌인지과학',
                description: 'AI를 응용한 뇌인지 분야의 혁신 추구',
                gradient: 'from-cyan-500 to-blue-500',
              },
              {
                icon: <Code2 className="w-8 h-8" />,
                emoji: '💻',
                title: '컴퓨터공학',
                description: '융합적 사고의 기초',
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                icon: <Gamepad2 className="w-8 h-8" />,
                emoji: '🎮',
                title: '게임 개발',
                description: '게이미피케이션을 통한 자아 실현',
                gradient: 'from-green-500 to-emerald-500',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="group relative p-6 bg-slate-100 dark:bg-white/5 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/30 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                <div className="relative">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-4xl">{item.emoji}</span>
                    <div className={`p-2 bg-gradient-to-br ${item.gradient} rounded-lg opacity-80`}>
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-600 dark:text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            취미
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: '🎮',
                title: '게임 하기',
                description: '가리는 게임 없습니다..',
                gradient: 'from-indigo-500 to-purple-500',
              },
              {
                emoji: '📖',
                title: '소설 읽기',
                description: '가리는 소설 없습니다..',
                gradient: 'from-pink-500 to-rose-500',
              },
              {
                emoji: '🎬',
                title: '영화 보기',
                description: '가리는 영화 없습니다..',
                gradient: 'from-amber-500 to-orange-500',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="group relative p-6 bg-slate-100 dark:bg-white/5 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/30 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                <div className="relative">
                  <div className="flex items-center justify-center mb-4">
                    <span className="text-6xl">{item.emoji}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-center">{item.title}</h3>
                  <p className="text-slate-600 dark:text-gray-400 text-center">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2026 Goals Section */}
      <section className="py-20 px-4 bg-slate-100 dark:bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            2026 목표
          </motion.h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                title: 'DWNC 활동을 통해 Vive Coding 능력 향상',
                description: '개발 워크숍과 협업 프로젝트를 통한 실시간 코딩 역량 강화',
              },
              {
                title: '자체적인 포트폴리오 성과물 만들기',
                description: '배운 기술을 활용한 독창적인 프로젝트 구현 및 공개',
              },
            ].map((goal, index) => (
              <motion.div
                key={index}
                className="group relative p-8 bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border-2 border-slate-200 dark:border-white/10 hover:border-green-500 dark:hover:border-green-400 transition-all duration-300 shadow-lg"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
                <div className="relative flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{goal.title}</h3>
                    <p className="text-slate-600 dark:text-gray-400">{goal.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            기술 스택
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Current Skills */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  <Code2 className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                  <span className="text-slate-900 dark:text-white">현재 다룰 줄 아는 툴</span>
                </h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm">Current Skills</p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-purple-600 dark:text-purple-400 font-semibold mb-3">Intermediate</p>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'JavaScript', 'Java', 'C++'].map((skill) => (
                      <motion.span
                        key={skill}
                        className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 dark:from-purple-600/30 dark:to-pink-600/30 border border-purple-500/50 rounded-full text-sm text-slate-900 dark:text-white"
                        whileHover={{ scale: 1.05, borderColor: 'rgb(168 85 247)' }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-cyan-600 dark:text-cyan-400 font-semibold mb-3">Beginner</p>
                  <div className="flex flex-wrap gap-2">
                    {['Godot', 'Unity'].map((skill) => (
                      <motion.span
                        key={skill}
                        className="px-4 py-2 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 dark:from-cyan-600/30 dark:to-blue-600/30 border border-cyan-500/50 rounded-full text-sm text-slate-900 dark:text-white"
                        whileHover={{ scale: 1.05, borderColor: 'rgb(34 211 238)' }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Learning Path */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 flex items-center gap-2 text-slate-900 dark:text-white">
                  <span className="text-2xl">🎯</span>
                  배우고 싶은 기술
                </h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm">Learning Path</p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Godot', desc: '초급에서 심화 과정으로 레벨업' },
                  { name: 'Figma', desc: 'UI/UX 디자인 이해도 향상' },
                  { name: 'C#', desc: 'Unity 등 다양한 환경에서의 활용' },
                ].map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="p-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/30 transition-all"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <p className="font-semibold text-lg mb-1 text-slate-900 dark:text-white">{skill.name}</p>
                    <p className="text-slate-600 dark:text-gray-400 text-sm">{skill.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Guestbook Section */}
      <section className="py-20 px-4 bg-slate-100 dark:bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            방명록
          </motion.h2>

          <div className="max-w-3xl mx-auto space-y-6">
            <motion.div
              className="p-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/30 transition-all"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ x: 5 }}
            >
              <form onSubmit={handleAddEntry}>
                <div className="flex flex-col space-y-2">
                  <label className="text-sm font-semibold text-slate-900 dark:text-white">이름</label>
                  <input
                    type="text"
                    value={newEntry.name}
                    onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                    className="px-4 py-2 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-full focus:outline-none focus:border-slate-300 dark:focus:border-white/30"
                  />
                </div>
                <div className="flex flex-col space-y-2 mt-2">
                  <label className="text-sm font-semibold text-slate-900 dark:text-white">메시지</label>
                  <textarea
                    value={newEntry.message}
                    onChange={(e) => setNewEntry({ ...newEntry, message: e.target.value })}
                    className="px-4 py-2 bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-full focus:outline-none focus:border-slate-300 dark:focus:border-white/30"
                    rows={3}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 text-white rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 transition-colors"
                >
                  메시지 남기기
                </button>
              </form>
            </motion.div>

            {guestbookEntries.map((entry) => (
              <motion.div
                key={entry.id}
                className="p-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/30 transition-all"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                whileHover={{ x: 5 }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{entry.emoji}</span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{entry.name}</h3>
                    <p className="text-slate-600 dark:text-gray-400 text-sm">{entry.timestamp}</p>
                    <p className="text-slate-600 dark:text-gray-400 mt-2">{entry.message}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-slate-200 dark:border-white/10">
        <div className="max-w-6xl mx-auto text-center space-y-2">
          <p className="text-slate-600 dark:text-gray-400">© 2026 권혁준. All rights reserved.</p>
          <p className="text-slate-500 dark:text-gray-500 text-sm">
            Built with React + Tailwind CSS + Motion, Deployed on Vercel
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}