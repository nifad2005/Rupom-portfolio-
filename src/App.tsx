/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin, Camera, Music, Sun, Code, Palette, Globe, Mail, ArrowRight, ExternalLink } from 'lucide-react';

export default function App() {
  const projects = [
    {
      title: "Sonar Bangla Digital",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=800&auto=format&fit=crop",
      desc: "A digital platform celebrating Bangladeshi heritage through interactive storytelling."
    },
    {
      title: "Dhaka Pulse",
      category: "UI/UX Design",
      image: "https://images.unsplash.com/photo-1594394435381-80456106696b?q=80&w=800&auto=format&fit=crop",
      desc: "A mobile application concept for navigating the vibrant streets and culture of Dhaka."
    },
    {
      title: "Riverine Echoes",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1518107616385-ad30833dd60c?q=80&w=800&auto=format&fit=crop",
      desc: "A visual documentary capturing the life along the major rivers of Bangladesh."
    }
  ];

  const skills = [
    { name: "Web Development", icon: <Code size={20} /> },
    { name: "Visual Design", icon: <Palette size={20} /> },
    { name: "Cultural Strategy", icon: <Globe size={20} /> },
    { name: "Photography", icon: <Camera size={20} /> }
  ];

  return (
    <div className="min-h-screen bg-[#f5f2ed] text-[#1a1a1a] font-sans selection:bg-[#f42a41] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#f5f2ed]/80 backdrop-blur-md border-b border-[#1a1a1a]/5 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className="font-serif text-xl font-bold tracking-tight">Rupom <span className="italic text-[#f42a41]">Islam</span></span>
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
            <a href="#work" className="hover:text-[#f42a41] transition-colors">Work</a>
            <a href="#about" className="hover:text-[#f42a41] transition-colors">About</a>
            <a href="#contact" className="hover:text-[#f42a41] transition-colors">Contact</a>
          </div>
          <button className="md:hidden">
            <div className="w-6 h-0.5 bg-black mb-1.5" />
            <div className="w-6 h-0.5 bg-black" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=2000&auto=format&fit=crop" 
            alt="Beautiful Bangladesh Landscape" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 mb-6 border border-white/30 rounded-full text-white text-xs tracking-[0.2em] uppercase backdrop-blur-sm">
              Creative Professional
            </span>
            <h1 className="font-serif text-6xl md:text-8xl text-white mb-6 leading-tight">
              Rupom <br />
              <span className="italic text-[#f42a41]">Islam</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-light tracking-wide mb-10">
              Blending modern technology with the timeless spirit of Bangladesh.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#work" className="px-8 py-4 bg-[#f42a41] text-white rounded-full font-medium hover:bg-[#d42438] transition-all shadow-xl shadow-[#f42a41]/20">
                View My Work
              </a>
              <a href="#contact" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-all">
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </header>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl mb-8 leading-snug">
              Rooted in tradition, <br />
              <span className="italic text-[#006a4e]">Driven by innovation</span>
            </h2>
            <div className="space-y-6 text-lg text-[#1a1a1a]/70 leading-relaxed">
              <p>
                I am Rupom Islam, a creative professional based in Bangladesh. My work is a reflection 
                of my deep love for my country—its rivers, its people, and its vibrant history.
              </p>
              <p>
                I specialize in creating digital experiences that bridge the gap between cultural 
                heritage and modern design. Whether it's through code, design, or photography, 
                my goal is to tell stories that resonate.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-6">
              {skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[#1a1a1a]/5">
                  <div className="text-[#f42a41]">{skill.icon}</div>
                  <span className="text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1594394435381-80456106696b?q=80&w=1000&auto=format&fit=crop" 
                alt="Rupom Islam's Creative Vision" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-[#006a4e] text-white p-8 rounded-3xl shadow-xl max-w-[240px] hidden lg:block">
              <p className="font-serif italic text-xl mb-2">"Ami Bangladesh bhalo bashi."</p>
              <p className="text-xs uppercase tracking-widest text-white/60">- Rupom Islam</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="bg-white py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[#f42a41] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Selected Projects</span>
              <h2 className="font-serif text-5xl">My Creative <span className="italic">Journey</span></h2>
            </div>
            <p className="text-[#1a1a1a]/50 max-w-sm text-right">
              A collection of works that explore the intersection of technology and Bangladeshi culture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-6 relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
                      <ExternalLink size={20} />
                    </div>
                  </div>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#f42a41] font-bold mb-2 block">{project.category}</span>
                <h3 className="font-serif text-2xl mb-3 group-hover:text-[#f42a41] transition-colors">{project.title}</h3>
                <p className="text-[#1a1a1a]/60 text-sm leading-relaxed">{project.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-5xl mb-8">Let's build something <span className="italic text-[#006a4e]">meaningful</span> together.</h2>
          <p className="text-xl text-[#1a1a1a]/60 mb-12 max-w-2xl mx-auto">
            Whether you have a project in mind or just want to talk about the beauty of Bangladesh, I'd love to hear from you.
          </p>
          <a 
            href="mailto:hello@rupomislam.com" 
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#1a1a1a] text-white rounded-full text-lg font-medium hover:bg-[#333] transition-all shadow-2xl"
          >
            <Mail size={20} />
            <span>Say Hello</span>
            <ArrowRight size={20} className="ml-2" />
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div>
              <h2 className="font-serif text-3xl mb-4">Rupom Islam</h2>
              <p className="text-white/40 max-w-xs leading-relaxed">
                Celebrating the spirit of Bangladesh through modern digital experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] text-white/30 mb-6">Navigation</h4>
                <ul className="space-y-4 text-sm">
                  <li><a href="#work" className="hover:text-[#f42a41] transition-colors">Work</a></li>
                  <li><a href="#about" className="hover:text-[#f42a41] transition-colors">About</a></li>
                  <li><a href="#contact" className="hover:text-[#f42a41] transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] text-white/30 mb-6">Social</h4>
                <ul className="space-y-4 text-sm">
                  <li><a href="#" className="hover:text-[#f42a41] transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-[#f42a41] transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-[#f42a41] transition-colors">LinkedIn</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs uppercase tracking-widest">© 2026 Rupom Islam. All rights reserved.</p>
            <div className="flex items-center gap-2 text-white/20 text-xs uppercase tracking-widest">
              <span>Made with</span>
              <Heart size={12} className="text-[#f42a41]" fill="currentColor" />
              <span>in Bangladesh</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
