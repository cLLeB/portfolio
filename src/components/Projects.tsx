'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Smartphone, Code, MessageCircle, ChevronLeft, ChevronRight, EyeOff, Terminal, Plug, BookOpen, GraduationCap, Package, ShoppingCart, Store, Download, ScanFace, BatteryCharging, Activity, Cpu } from 'lucide-react'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import ImageModal from './ui/ImageModal'
import { useLanguage } from '@/context/LanguageContext'

const Projects = () => {
  const { t } = useLanguage()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedAlt, setSelectedAlt] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Static config for icons and links. Order must match projects.items in the
  // translation files. The two arrays are zipped by index below.
  const projectConfig = [
    {
      icon: BatteryCharging,
      github: 'https://github.com/cLLeB/usb-c-charge-controller',
      technologies: ['ESP32-C3', 'C++', 'KiCad', 'PCB Prototyping', 'Wi-Fi', 'Bluetooth'],
      image: '/projects/charger-board.jpg'
    },
    {
      icon: Activity,
      github: 'https://github.com/cLLeB/lock-in-amplifier',
      technologies: ['Analog Electronics', 'KiCad', 'LTspice', 'ngspice'],
      image: '/projects/lockin-board.jpg'
    },
    {
      icon: Cpu,
      technologies: ['Cadence Virtuoso', '45 nm CMOS'],
      image: '/projects/cmos-schematic.png'
    },
    {
      icon: EyeOff,
      github: 'https://github.com/cLLeB/stegno',
      store: 'https://apps.microsoft.com/detail/9phgxx54j7s8',
      technologies: ['Rust', 'Tauri', 'Kotlin', 'Jetpack Compose', 'UniFFI', 'AES-256-GCM'],
      image: '/projects/stegno.png'
    },
    {
      icon: Terminal,
      github: 'https://github.com/cLLeB/gear',
      store: 'https://apps.microsoft.com/detail/9p479wc1krqf',
      demo: 'https://gear.kyere.me',
      releases: 'https://github.com/cLLeB/gear/releases',
      technologies: ['Rust', 'Tauri 2', 'React 19', 'TypeScript', 'CodeMirror 6'],
      image: '/projects/gear.png'
    },
    {
      icon: MessageCircle,
      github: 'https://github.com/1iammyself/ephemeral-chat',
      store: 'https://apps.microsoft.com/detail/9nbpvp9xjwhw',
      demo: 'https://chat.kyere.me',
      technologies: ['React', 'Node.js', 'Express', 'Rust', 'WebSockets', 'HPKE'],
      image: '/awards/chat.png'
    },
    {
      icon: ScanFace,
      github: 'https://github.com/cLLeB/verification-system',
      demo: 'https://verify.kyere.me',
      releases: 'https://github.com/cLLeB/verification-system/releases',
      technologies: ['Python', 'Flask', 'InsightFace', 'MediaPipe', 'ONNX Runtime', 'Kotlin'],
      image: '/projects/biometric-verify.png'
    },
    {
      icon: Plug,
      github: 'https://github.com/cLLeB/embedded-system',
      store: 'https://apps.microsoft.com/detail/9nbjqfff14lv',
      releases: 'https://github.com/cLLeB/embedded-system/releases',
      technologies: ['C++', 'Arduino Uno', 'Kotlin', 'Bluetooth', 'Relay Control', 'Embedded Testing'],
      image: '/projects/smart-socket.jpeg'
    },
    {
      icon: BookOpen,
      github: 'https://github.com/cLLeB/bible-app',
      releases: 'https://github.com/cLLeB/bible-app/releases',
      technologies: ['Rust', 'Tauri', 'React', 'SQLite', 'Zustand'],
      image: '/projects/bible-app.png'
    },
    {
      icon: GraduationCap,
      github: 'https://github.com/cLLeB/Unimatch',
      demo: 'https://unimatchgh.app',
      technologies: ['React', 'TypeScript', 'Vite', 'Supabase', 'Playwright'],
      image: '/projects/unimatch.png'
    },
    {
      icon: Package,
      github: 'https://github.com/cLLeB/ephdrops',
      store: 'https://apps.microsoft.com/detail/9ndrpq0zd8kt',
      demo: 'https://beternow-ephdrops.hf.space',
      technologies: ['AES-256-GCM', 'Docker', 'Hugging Face Spaces'],
      image: '/projects/ephemeral-drops.png'
    },
    {
      icon: ShoppingCart,
      github: 'https://github.com/cLLeB/pos',
      technologies: ['Python', 'Tkinter', 'SQLite', 'Paystack'],
    },
    {
      icon: Code,
      github: 'https://github.com/cLLeB/custom-lang-interpreter',
      releases: 'https://github.com/cLLeB/custom-lang-interpreter/releases',
      demo: 'https://drive.google.com/file/d/1JyCnuFcxy1rQczPMszvznoTu3jDlsswy/view',
      technologies: ['Rust', 'Lexer', 'Parser', 'AST', 'Tree-Walking Interpreter', 'REPL'],
      image: '/awards/custom-lang.png'
    },
    {
      icon: Smartphone,
      github: 'https://github.com/cLLeB/HubtelClone-Public',
      demo: 'https://drive.google.com/file/d/1RQZIu7f-NeHHZTHBEbZxkhkEXeJ_vLxM/view',
      technologies: ['React Native', 'Bootstrap', 'Mobile Development', 'UI/UX'],
      image: '/awards/award_pic.png'
    }
  ]

  // Combine with translations
  const projects = (t('projects.items') as any[]).map((item, index) => ({
    ...item,
    ...(projectConfig[index] || {}),
    // provide shortTitle fallback
    shortTitle: item.shortTitle || (item.title ? item.title.split('-')[0].trim() : item.title),
    shortDesc: item.shortDesc || (item.description ? item.description.split('.').slice(0, 1)[0] + '.' : item.description)
  }))

  const itemsToShow = 1
  const maxIndex = projects.length - 1

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.4 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.4 }
      }
    })
  }

  const navigate = (newDirection: number) => {
    setDirection(newDirection)
    const nextIndex = currentIndex + newDirection
    if (nextIndex < 0) {
      setCurrentIndex(maxIndex)
    } else if (nextIndex > maxIndex) {
      setCurrentIndex(0)
    } else {
      setCurrentIndex(nextIndex)
    }
  }

  const paginate = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  // Get current chunk of projects
  const visibleProjects = [projects[currentIndex]]

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-black/90 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-900/5 via-accent-900/5 to-accent-900/5 dark:from-accent-900/20 dark:via-accent-900/20 dark:to-accent-900/20"></div>

      <motion.div
        ref={ref}
        className="container mx-auto px-6 relative z-10"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 drop-shadow-2xl">
            {t('projects.title')} <span>{t('projects.subtitle')}</span>
          </h2>
          {!isMobile && (
            <p className="text-xl text-gray-600 dark:text-gray-200 max-w-3xl mx-auto mb-8 drop-shadow-lg">
              {t('projects.description')}
            </p>
          )}
        </motion.div>

        <div className="relative group max-w-4xl mx-auto">
          {/* Navigation Arrows - Only visible on desktop hover */}
          <div className="hidden lg:block absolute -left-20 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              onClick={() => navigate(-1)}
              className="p-4 rounded-full bg-white dark:bg-slate-800 shadow-xl border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={28} />
            </motion.button>
          </div>

          <div className="hidden lg:block absolute -right-20 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              onClick={() => navigate(1)}
              className="p-4 rounded-full bg-white dark:bg-slate-800 shadow-xl border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={28} />
            </motion.button>
          </div>

          {/* Carousel Content */}
          <div className="min-h-[500px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = Math.abs(offset.x) > 50 && Math.abs(velocity.x) > 500
                  if (swipe) {
                    navigate(offset.x > 0 ? -1 : 1)
                  }
                }}
              >
                {visibleProjects.map((project, index) => (
                  <motion.div
                    key={`${currentIndex}-${index}`}
                    className="group relative bg-white dark:bg-black/60 backdrop-blur-md rounded-3xl p-5 sm:p-10 border border-gray-200 dark:border-accent-500/30 hover:border-accent-500/50 transition-all duration-500 shadow-xl flex flex-col h-full overflow-hidden"
                    whileHover={{ y: -5 }}
                  >
                    {/* Glassmorphism Highlight */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-accent-600/5 rounded-3xl pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
                        <div className="flex items-center space-x-4 min-w-0">
                          {project.image ? (
                            <div
                              className="w-12 h-12 rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300 border border-gray-200 dark:border-white/10 shadow-md flex-shrink-0"
                              onClick={() => {
                                setSelectedImage(project.image)
                                setSelectedAlt(project.title)
                              }}
                            >
                              <Image
                                src={project.image}
                                alt={project.title}
                                width={56}
                                height={56}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 bg-accent-700 dark:bg-accent-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-md flex-shrink-0">
                              {project.icon && <project.icon size={24} className="text-white" />}
                            </div>
                          )}
                          <div className="min-w-0">
                            <h3 className="break-words text-xl sm:text-2xl font-bold text-gray-800 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-300">
                              {isMobile ? (project.shortTitle || project.title) : project.title}
                            </h3>
                            <span className="text-xs sm:text-sm text-accent-600 dark:text-accent-400 font-medium tracking-wider uppercase">
                              {project.category}
                            </span>
                          </div>

                        </div>

                        <div className="flex space-x-2 flex-shrink-0">
                          {project.github && (
                            <motion.a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} source on GitHub`}
                              className="flex items-center justify-center p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Github size={18} />
                            </motion.a>
                          )}
                          {project.store && (
                            <motion.a
                              href={project.store}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} on the Microsoft Store`}
                              className="flex items-center justify-center p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Store size={18} />
                            </motion.a>
                          )}
                          {project.releases && (
                            <motion.a
                              href={project.releases}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} downloads and release notes`}
                              className="flex items-center justify-center p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Download size={18} />
                            </motion.a>
                          )}
                          {project.demo && (
                            <motion.a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live site`}
                              className="flex items-center justify-center p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-gray-400 hover:text-accent-600 dark:hover:text-accent-400"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <ExternalLink size={18} />
                            </motion.a>
                          )}
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-300 break-words leading-relaxed mb-6 text-base sm:text-lg">
                        {isMobile ? (project.shortDesc || project.description) : project.description}
                      </p>


                      <div className="mb-6 flex-grow">
                        <h4 className="text-xs font-bold text-gray-800 dark:text-white mb-4 uppercase tracking-widest opacity-70">{t('projects.key_features')}</h4>
                        <ul className="space-y-2">
                          {Array.isArray(project.features) && project.features.slice(0, 3).map((feature: string, featureIndex: number) => (
                            <li key={featureIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                              <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                              <span className="min-w-0 break-words sm:line-clamp-2">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.technologies && project.technologies.slice(0, 4).map((tech: string, techIndex: number) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-full text-[10px] sm:text-xs font-semibold border border-gray-200 dark:border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Indicators: the button is the tap area, the span is the dot */}
          <div className="flex justify-center items-center mt-4 sm:mt-8">
            {projects.map((project, i) => (
              <motion.button
                key={i}
                onClick={() => paginate(i)}
                aria-label={project.title}
                aria-current={currentIndex === i}
                className={`group/dot h-11 min-w-0 flex items-center justify-center ${currentIndex === i
                  ? 'flex-none w-10 sm:w-16'
                  : 'flex-1 max-w-[24px]'
                  }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${currentIndex === i
                    ? 'w-8 sm:w-12 bg-accent-700 dark:bg-accent-600'
                    : 'w-2 sm:w-3 bg-gray-300 dark:bg-white/20 group-hover/dot:bg-gray-400 dark:group-hover/dot:bg-white/40'
                    }`}
                />
              </motion.button>
            ))}
          </div>
        </div>

        {/* GitHub Link */}
        <motion.div
          className="text-center mt-12 sm:mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <motion.a
            href="https://github.com/cLLeB"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 text-gray-900 dark:text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg border border-gray-200 dark:border-white/10 shadow-xl transition-all duration-300 group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={22} className="group-hover:text-accent-500 transition-colors" />
            <span>{t('projects.view_github')}</span>
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </motion.div>

      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
        alt={selectedAlt}
      />
    </section>
  )
}

export default Projects
