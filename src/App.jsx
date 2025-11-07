import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const projects = [
    {
      title: 'Telemedical Web Platform',
      description: [
        'Full-stack telemedicine platform with peer-to-peer video calling (WebRTC)',
        'Real-time messaging system and appointment scheduling',
        'Complete backend API with secure authentication'
      ],
      stack: ['React', 'Node.js', 'Express', 'Firebase', 'Socket.IO', 'WebRTC'],
      liveLink: '#',
      codeLink: 'https://github.com/kgbadao'
    },
    {
      title: 'Smart House Automation System',
      description: [
        '2nd Place Award-Winner - University Smart Systems Competition',
        'Arduino-based automation with motion, temperature, and light sensors',
        'Real-time monitoring and automated control logic'
      ],
      stack: ['Arduino', 'C++', 'Embedded Systems', 'Sensors'],
      liveLink: '#',
      codeLink: 'https://github.com/kgbadao'
    },
    {
      title: '2D Galaxy Shooter Game',
      description: [
        'Fully functional game with AI enemies, collision detection, and scoring',
        'Object-oriented design with clean code architecture',
        'Graphics rendering and real-time game loop management'
      ],
      stack: ['C#', 'SDL', 'Game Development'],
      liveLink: '#',
      codeLink: 'https://github.com/kgbadao'
    }
  ];

  const skills = [
    { icon: '⚛️', name: 'React' },
    { icon: '🔥', name: 'Firebase' },
    { icon: '🟢', name: 'Node.js' },
    { icon: '⚙️', name: 'Express.js' },
    { icon: '💬', name: 'Socket.IO' },
    { icon: '📹', name: 'WebRTC' },
    { icon: '🔗', name: 'JavaScript' },
    { icon: '⚡', name: 'Arduino' },
    { icon: '🐙', name: 'C++' },
  ];

  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed w-full top-0 bg-white z-50 border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-amber-500 bg-clip-text text-transparent">
            Khadijah
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['hero', 'about', 'projects', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="capitalize text-gray-700 hover:text-purple-600 transition font-medium"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200">
            {['hero', 'about', 'projects', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-6 py-3 capitalize text-gray-700 hover:text-purple-600 hover:bg-gray-50 transition font-medium"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-6xl font-bold leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-purple-600 to-amber-500 bg-clip-text text-transparent">Khadijah</span> 👋
              </h1>
              <p className="text-lg text-purple-600 font-semibold">
                Full-Stack Developer | Embedded Systems | Real-Time Applications
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                I build efficient, scalable web solutions and embedded systems. Specialized in full-stack development with React, Node.js, and Firebase.
              </p>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="bg-gradient-to-r from-purple-600 to-amber-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-300 transition transform hover:scale-105"
                >
                  View My Projects
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-white border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition transform hover:scale-105"
                >
                  Contact Me
                </button>
              </div>
            </div>
            <div className="flex justify-center hidden md:block">
              <div className="w-64 h-64 bg-gradient-to-br from-purple-100 to-amber-100 rounded-full flex items-center justify-center text-8xl shadow-lg">
                💻
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-gray-900">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div className="flex justify-center md:justify-start">
              <div className="w-80 h-64 bg-gradient-to-br from-purple-100 to-amber-100 rounded-2xl flex items-center justify-center text-6xl shadow-lg">
                🚀
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed text-lg">
                I'm a Computer Engineer passionate about building efficient, scalable solutions. I specialize in full-stack web development using React, Node.js, and Firebase, and have hands-on experience with embedded systems using Arduino and C++.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                I've built real products from the ground up: a telemedicine platform with real-time video consultation and messaging, a smart home automation system (2nd place award winner), and various software projects. I combine strong technical skills with attention to detail to create reliable, user-centered solutions.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Always eager to learn, solve complex problems, and contribute to innovative projects.
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Technical Skills</h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {skills.map((skill, i) => (
                <div key={i} className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-md transition">
                  <span className="text-3xl">{skill.icon}</span>
                  <span className="text-sm font-semibold text-gray-700 text-center">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-amber-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-gray-900">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div key={i} className="border border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition bg-white">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-amber-500 rounded-full mb-4"></div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{project.title}</h3>
                <ul className="space-y-2 mb-4">
                  {project.description.map((point, j) => (
                    <li key={j} className="text-gray-600 text-sm flex gap-2">
                      <span className="text-amber-500">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech, j) => (
                    <span key={j} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <a 
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-purple-600 hover:text-white bg-transparent hover:bg-purple-600 border border-purple-600 rounded-full px-4 py-2 transition font-semibold text-sm text-center transform hover:scale-105"
                  >
                    View Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-gray-900">Get In Touch</h2>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            I'm always open to discussing new opportunities, freelance work, or collaborations. Feel free to reach out!
          </p>
          
          <div className="bg-gradient-to-r from-purple-50 to-amber-50 border-2 border-purple-200 rounded-xl p-6 mb-8">
            <p className="text-gray-900 font-semibold text-lg">kgbadamosi2015@gmail.com</p>
          </div>

          <div className="flex gap-4 flex-wrap">
            <a 
              href="https://www.linkedin.com/in/khadijah-gbadamosi-620906317" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 px-6 py-3 border-2 border-purple-600 rounded-full text-purple-600 hover:bg-purple-600 hover:text-white transition font-semibold transform hover:scale-105"
            >
              <Linkedin size={20} /> LinkedIn
            </a>
            <a 
              href="https://github.com/kgbadao" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 px-6 py-3 border-2 border-purple-600 rounded-full text-purple-600 hover:bg-purple-600 hover:text-white transition font-semibold transform hover:scale-105"
            >
              <Github size={20} /> GitHub
            </a>
            <a 
              href="mailto:kgbadamosi2015@gmail.com" 
              className="flex items-center gap-2 px-6 py-3 border-2 border-purple-600 rounded-full text-purple-600 hover:bg-purple-600 hover:text-white transition font-semibold transform hover:scale-105"
            >
              <Mail size={20} /> Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-50 border-t border-gray-200 text-center text-gray-500">
        <p>© 2025 Khadijah Gbadamosi. Available for remote work and collaborations. Built with ❤️ using React & Tailwind.</p>
      </footer>
    </div>
  );
}