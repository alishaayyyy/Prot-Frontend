// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import Hero from '../components/Hero';
// import ProjectCard from '../components/ProjectCard';
// import { motion } from 'framer-motion';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Briefcase, GraduationCap, Code2, Mail, Phone, MapPin, 
//   Globe, Linkedin, Github, Cpu, ExternalLink, Award, FileText, Database, ShieldCheck, Send
// } from 'lucide-react';

// // Animation Variants
// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
// };

// const Home = () => {
//   const [projects, setProjects] = useState([]);
//   const [formData, setFormData] = useState({ name: '', email: '', message: '' });
//   const [status, setStatus] = useState({ type: '', msg: '' });
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchProjects = async () => {
//       try {
//         const res = await axios.get(`${import.meta.env.VITE_API_URL}/projects`);
//         setProjects(res.data);
//       } catch (err) { console.error(err); }
//     };
//     fetchProjects();
//   }, []);

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     setStatus({ type: 'loading', msg: 'Sending...' });
//     try {
//       // Backend route handle karne ke liye
//       await axios.post(`${import.meta.env.VITE_API_URL}/contact`, formData);
//       setStatus({ type: 'success', msg: 'Message sent successfully!' });
//       setFormData({ name: '', email: '', message: '' });
//       setTimeout(() => setStatus({ type: '', msg: '' }), 5000);
//     } catch (err) {
//       setStatus({ type: 'error', msg: 'Failed to send message. Try again.' });
//     }
//   };

//   return (
//     <div className="bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-x-hidden">
//       <Hero />

//       {/* --- ABOUT & SKILLS --- */}
//       <motion.section 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={fadeInUp}
//         id="about" 
//         className="py-28 px-6 max-w-7xl mx-auto"
//       >
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
//           <div className="lg:col-span-7 space-y-6">
//             <h2 className="text-5xl font-black tracking-tighter uppercase">
//               Design. Code. <span className="text-accent-cyan">Deploy.</span>
//             </h2>
//             <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
//               I am <span className="text-slate-900 dark:text-white font-bold underline decoration-accent-cyan underline-offset-4">Alisha Amir</span>, 
//               a Full-Stack Developer at DHA Suffa University. I specialize in building robust web architectures and seamless user interfaces.
//             </p>
            
//             <div className="flex flex-wrap gap-4 pt-4">
//               <button onClick={() => navigate('/cv')} className="flex items-center gap-2 bg-accent-cyan text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition-all">
//                 <FileText size={20} /> View CV (Image)
//               </button>
//               <a href="https://mentorship.aykays.com/inprogress/tbgOYi8H2f79xa3afVng" target="_blank" className="flex items-center gap-2 border-2 border-slate-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
//                 <ExternalLink size={20} /> Aykays Proof
//               </a>
//             </div>
//           </div>

//           <motion.div variants={staggerContainer} className="lg:col-span-5 grid grid-cols-2 gap-3">
//             {[
//               { name: 'MERN Stack', icon: <Globe size={18}/> },
//               { name: 'C / C++', icon: <Cpu size={18}/> },
//               { name: 'Firebase', icon: <ShieldCheck size={18}/> },
//               { name: 'Data Structures', icon: <Code2 size={18}/> },
//               { name: 'RESTful APIs', icon: <Globe size={18}/> },
//               { name: 'MongoDB', icon: <Database size={18}/> }
//             ].map((skill) => (
//               <motion.div key={skill.name} variants={fadeInUp} className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center gap-3 hover:border-accent-cyan transition-colors">
//                 <span className="text-accent-cyan">{skill.icon}</span>
//                 <span className="text-sm font-bold">{skill.name}</span>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* --- TIMELINE (Experience & Education) --- */}
//       <motion.section 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//         variants={fadeInUp}
//         className="py-28 bg-slate-50/50 dark:bg-slate-900/20 px-6 border-y border-slate-100 dark:border-slate-800"
//       >
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
//           <div className="space-y-12">
//             <h3 className="text-3xl font-black flex items-center gap-4"><Briefcase className="text-accent-cyan" /> Experience</h3>
//             <div className="space-y-12 ml-4 border-l-2 border-slate-200 dark:border-slate-700 pl-8">
//               <TimelineItem title="MERN Intern" org="Aykays" date="Mar 2026 - Present" desc="Verified mentee working on large-scale web ecosystems." />
//               <TimelineItem title="Software Intern" org="Next AI Agent" date="May 2026 - June 2026" desc="Managed deployment pipelines and AI integration." />
//             </div>
//           </div>
//           <div className="space-y-12">
//             <h3 className="text-3xl font-black flex items-center gap-4"><GraduationCap className="text-accent-cyan" /> Education</h3>
//             <div className="space-y-12 ml-4 border-l-2 border-slate-200 dark:border-slate-700 pl-8">
//               <TimelineItem title="BS Computer Science" org="DHA Suffa University" date="2025 - 2029" desc="Core Software Engineering & Algorithms." />
//               <TimelineItem title="Intermediate (CS)" org="GGDC Zamzama" date="2023 - 2025" desc="Specialized in Physics, Math & CS." />
//             </div>
//           </div>
//         </div>
//       </motion.section>

//       {/* --- PROJECTS --- */}
//       <motion.section 
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//         variants={fadeInUp}
//         id="projects" 
//         className="py-28 px-6 max-w-7xl mx-auto"
//       >
//         <h2 className="text-4xl font-black uppercase mb-16 text-center">Recent <span className="text-accent-cyan">Deployments</span></h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//           {projects.map((proj) => <ProjectCard key={proj._id} project={proj} />)}
//         </div>
//       </motion.section>

//       {/* --- CONTACT & FORM --- */}
//       <motion.section 
//         initial={{ opacity: 0, scale: 0.95 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.8 }}
//         id="contact" 
//         className="py-28 px-6"
//       >
//         <div className="max-w-6xl mx-auto bg-slate-900 dark:bg-slate-800 rounded-[3rem] p-10 md:p-16 relative overflow-hidden shadow-2xl">
//           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start text-white">
            
//             {/* Contact Info Side */}
//             <div className="space-y-10">
//               <div>
//                 <h2 className="text-5xl font-black leading-tight">Let's start a <span className="text-accent-cyan">project.</span></h2>
//                 <p className="text-slate-400 mt-4 text-lg">Send me a message and I'll get back to you within 24 hours.</p>
//               </div>
              
//               <div className="space-y-6">
//                 <ContactInfo icon={<Mail/>} text="alisha12740@gmail.com" label="Email" />
//                 <ContactInfo icon={<Phone/>} text="+92 315 2301 032" label="Phone" />
//                 <ContactInfo icon={<MapPin/>} text="Karachi, Pakistan" label="Location" />
//               </div>

//               <div className="flex gap-4 pt-4">
//                 <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-accent-cyan transition-all"><Linkedin size={24}/></a>
//                 <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-accent-cyan transition-all"><Github size={24}/></a>
//               </div>
//             </div>

//             {/* Form Side */}
//             <form onSubmit={handleFormSubmit} className="space-y-5 bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 backdrop-blur-xl">
//               <div className="space-y-2">
//                 <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
//                 <input 
//                   type="text" 
//                   required
//                   placeholder="John Doe"
//                   className="w-full bg-slate-900/50 border border-white/10 p-4 rounded-2xl outline-none focus:border-accent-cyan transition-all"
//                   value={formData.name}
//                   onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
//                 <input 
//                   type="email" 
//                   required
//                   placeholder="name@example.com"
//                   className="w-full bg-slate-900/50 border border-white/10 p-4 rounded-2xl outline-none focus:border-accent-cyan transition-all"
//                   value={formData.email}
//                   onChange={(e) => setFormData({...formData, email: e.target.value})}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Message</label>
//                 <textarea 
//                   rows="4" 
//                   required
//                   placeholder="Tell me about your project..."
//                   className="w-full bg-slate-900/50 border border-white/10 p-4 rounded-2xl outline-none focus:border-accent-cyan transition-all resize-none"
//                   value={formData.message}
//                   onChange={(e) => setFormData({...formData, message: e.target.value})}
//                 />
//               </div>

//               <button 
//                 type="submit" 
//                 disabled={status.type === 'loading'}
//                 className="w-full bg-accent-cyan text-slate-900 font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent-cyan/20 disabled:opacity-50"
//               >
//                 {status.type === 'loading' ? 'Processing...' : (
//                   <>Send Message <Send size={20}/></>
//                 )}
//               </button>

//               {status.msg && (
//                 <p className={`text-center text-sm font-bold mt-4 ${status.type === 'error' ? 'text-red-400' : 'text-accent-cyan'}`}>
//                   {status.msg}
//                 </p>
//               )}
//             </form>

//           </div>
//           <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent-cyan/20 rounded-full blur-[80px]"></div>
//         </div>
//       </motion.section>
//     </div>
//   );
// };

// const TimelineItem = ({ title, org, date, desc }) => (
//   <div className="relative group">
//     <div className="absolute -left-[41px] top-1.5 w-4 h-4 bg-accent-cyan rounded-full group-hover:scale-150 transition-transform shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
//     <span className="text-xs font-black text-slate-400 dark:text-slate-500 tracking-tighter uppercase">{date}</span>
//     <h4 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h4>
//     <p className="text-accent-cyan font-bold text-sm">{org}</p>
//     <p className="text-slate-500 text-sm mt-3 leading-relaxed">{desc}</p>
//   </div>
// );

// const ContactInfo = ({ icon, text, label }) => (
//   <div className="flex items-center gap-5">
//     <div className="p-4 bg-accent-cyan/20 text-accent-cyan rounded-2xl">{icon}</div>
//     <div>
//       <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">{label}</p>
//       <p className="font-bold text-lg">{text}</p>
//     </div>
//   </div>
// );

// export default Home;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'motion/react'; // Latest import for framer-motion
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, GraduationCap, Code2, Mail, Phone, MapPin, 
  Globe, Linkedin, Github, Cpu, ExternalLink, FileText, Database, ShieldCheck, Send, Layout
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/projects`);
        setProjects(res.data);
      } catch (err) { console.error(err); }
    };
    fetchProjects();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', msg: 'Sending...' });
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/contact`, formData);
      setStatus({ type: 'success', msg: 'Message sent successfully!' });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus({ type: '', msg: '' }), 5000);
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed to send message. Try again.' });
    }
  };

  return (
    <div className="bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-x-hidden">
      <Hero />

      {/* --- ABOUT & SKILLS --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        id="about" 
        className="py-28 px-6 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-5xl font-black tracking-tighter uppercase">
              Design. Code. <span className="text-accent-cyan">Scale.</span>
            </h2>
            {/* Professional Summary Updated */}
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              I am <span className="text-slate-900 dark:text-white font-bold underline decoration-accent-cyan underline-offset-4">Alisha Amir</span>, 
              a Full-Stack Developer specializing in the MERN stack. I bridge the gap between complex backend logic and intuitive frontend experiences to build high-performance web applications.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => navigate('/cv')} className="flex items-center gap-2 bg-accent-cyan text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition-all">
                <FileText size={20} /> View Resume
              </button>
              <a href="https://mentorship.aykays.com/inprogress/tbgOYi8H2f79xa3afVng" target="_blank" rel="noreferrer" className="flex items-center gap-2 border-2 border-slate-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                <ExternalLink size={20} /> Professional Verification
              </a>
            </div>
          </div>

          {/* Skills Grid - More balanced for Full Stack */}
          <motion.div variants={staggerContainer} className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { name: 'MERN Stack', icon: <Globe size={18}/> },
              { name: 'React / Next.js', icon: <Layout size={18}/> },
              { name: 'Node / Express', icon: <Cpu size={18}/> },
              { name: 'Tailwind CSS', icon: <Layout size={18}/> },
              { name: 'Firebase', icon: <ShieldCheck size={18}/> },
              { name: 'RESTful APIs', icon: <Database size={18}/> }
            ].map((skill) => (
              <motion.div key={skill.name} variants={fadeInUp} className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center gap-3 hover:border-accent-cyan transition-colors">
                <span className="text-accent-cyan">{skill.icon}</span>
                <span className="text-sm font-bold">{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* --- TIMELINE --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-28 bg-slate-50/50 dark:bg-slate-900/20 px-6 border-y border-slate-100 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <h3 className="text-3xl font-black flex items-center gap-4"><Briefcase className="text-accent-cyan" /> Experience</h3>
            <div className="space-y-12 ml-4 border-l-2 border-slate-200 dark:border-slate-700 pl-8">
              <TimelineItem title="MERN Stack Intern" org="Aykays" date="Mar 2026 - Present" desc="Contributing to production-level web ecosystems and modern UI architectures." />
              <TimelineItem title="Full Stack Developer Intern" org="Next AI Agent" date="May 2026 - June 2026" desc="Architected scalable web solutions and streamlined deployment workflows." />
            </div>
          </div>
          <div className="space-y-12">
            <h3 className="text-3xl font-black flex items-center gap-4"><GraduationCap className="text-accent-cyan" /> Education</h3>
            <div className="space-y-12 ml-4 border-l-2 border-slate-200 dark:border-slate-700 pl-8">
              <TimelineItem title="BS Computer Science" org="DHA Suffa University" date="2025 - 2029" desc="Specializing in Algorithms and Software Engineering." />
              <TimelineItem title="Intermediate (CS)" org="GGDC Zamzama" date="2023 - 2025" desc="Academic focus on Mathematical Logic and Computer Science." />
            </div>
          </div>
        </div>
      </motion.section>

      {/* --- PROJECTS --- */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        id="projects" 
        className="py-28 px-6 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-black uppercase mb-16 text-center tracking-tight">Featured <span className="text-accent-cyan">Works</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((proj) => <ProjectCard key={proj._id} project={proj} />)}
        </div>
      </motion.section>

      {/* --- CONTACT & FORM --- */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        id="contact" 
        className="py-28 px-6"
      >
        <div className="max-w-6xl mx-auto bg-slate-900 dark:bg-slate-800 rounded-[3rem] p-10 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start text-white">
            
            <div className="space-y-10">
              <div>
                <h2 className="text-5xl font-black leading-tight">Let's build <span className="text-accent-cyan">together.</span></h2>
                <p className="text-slate-400 mt-4 text-lg">Have a project in mind or just want to say hi? My inbox is always open.</p>
              </div>
              
              <div className="space-y-6">
                <ContactInfo icon={<Mail/>} text="alishaasif12740@gmail.com" label="Email" />
                <ContactInfo icon={<Phone/>} text="+92 315 2301 032" label="Phone" />
                <ContactInfo icon={<MapPin/>} text="Karachi, Pakistan" label="Location" />
              </div>

              <div className="flex gap-4 pt-4">
                <a href="https://www.linkedin.com/in/alisha-amir" target="_blank" rel="noreferrer" className="p-4 bg-white/10 rounded-2xl hover:bg-accent-cyan hover:text-slate-900 transition-all"><Linkedin size={24}/></a>
                <a href="https://github.com/alishaayyyy" target="_blank" rel="noreferrer" className="p-4 bg-white/10 rounded-2xl hover:bg-accent-cyan hover:text-slate-900 transition-all"><Github size={24}/></a>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5 bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 backdrop-blur-xl">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Alisha Amir"
                  className="w-full bg-slate-900/50 border border-white/10 p-4 rounded-2xl outline-none focus:border-accent-cyan transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@example.com"
                  className="w-full bg-slate-900/50 border border-white/10 p-4 rounded-2xl outline-none focus:border-accent-cyan transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Message</label>
                <textarea 
                  rows="4" 
                  required
                  placeholder="Tell me about your project..."
                  className="w-full bg-slate-900/50 border border-white/10 p-4 rounded-2xl outline-none focus:border-accent-cyan transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit" 
                disabled={status.type === 'loading'}
                className="w-full bg-accent-cyan text-slate-900 font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent-cyan/20 disabled:opacity-50"
              >
                {status.type === 'loading' ? 'Processing...' : (
                  <>Send Message <Send size={20}/></>
                )}
              </button>

              {status.msg && (
                <p className={`text-center text-sm font-bold mt-4 ${status.type === 'error' ? 'text-red-400' : 'text-accent-cyan'}`}>
                  {status.msg}
                </p>
              )}
            </form>

          </div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent-cyan/20 rounded-full blur-[80px]"></div>
        </div>
      </motion.section>
    </div>
  );
};

const TimelineItem = ({ title, org, date, desc }) => (
  <div className="relative group">
    <div className="absolute -left-[41px] top-1.5 w-4 h-4 bg-accent-cyan rounded-full group-hover:scale-150 transition-transform shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
    <span className="text-xs font-black text-slate-400 dark:text-slate-500 tracking-tighter uppercase">{date}</span>
    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h4>
    <p className="text-accent-cyan font-bold text-sm">{org}</p>
    <p className="text-slate-500 text-sm mt-3 leading-relaxed">{desc}</p>
  </div>
);

const ContactInfo = ({ icon, text, label }) => (
  <div className="flex items-center gap-5">
    <div className="p-4 bg-accent-cyan/20 text-accent-cyan rounded-2xl">{icon}</div>
    <div>
      <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">{label}</p>
      <p className="font-bold text-lg">{text}</p>
    </div>
  </div>
);

export default Home;