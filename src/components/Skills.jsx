import React from 'react';
import ScrollReveal from './ScrollReveal';

const Skills = () => {
  return (
    <section className="py-section-gap px-gutter" id="skills">
      <div className="max-w-container-max mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="font-display-lg text-headline-md text-on-background">Technical Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Frontend */}
          <ScrollReveal className="glass-card p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">laptop_mac</span>
              <h3 className="font-headline-sm text-headline-sm">Frontend Engine</h3>
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/40 rounded-full text-xs font-label-caps font-bold">React.js</span>
                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/40 rounded-full text-xs font-label-caps font-bold">JavaScript (ES6+)</span>
                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/40 rounded-full text-xs font-label-caps font-bold">Tailwind CSS</span>
                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/40 rounded-full text-xs font-label-caps font-bold">HTML5 / CSS3</span>
                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/40 rounded-full text-xs font-label-caps font-bold">Responsive Design</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-label-caps">Redux</span>
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-label-caps">Bootstrap</span>
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-label-caps">Framer Motion</span>
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-label-caps">Shadcn UI</span>
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-label-caps">Axios</span>
                <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-label-caps">Figma</span>
              </div>
            </div>
          </ScrollReveal>
          
          {/* Backend */}
          <ScrollReveal className="glass-card p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-secondary text-3xl">terminal</span>
              <h3 className="font-headline-sm text-headline-sm">Core Backend</h3>
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/40 rounded-full text-xs font-label-caps font-bold">Node.js</span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/40 rounded-full text-xs font-label-caps font-bold">Express.js</span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/40 rounded-full text-xs font-label-caps font-bold">MySQL</span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/40 rounded-full text-xs font-label-caps font-bold">MongoDB</span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/40 rounded-full text-xs font-label-caps font-bold">RESTful APIs</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">Socket.io</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">JWT / bcrypt</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">Mongoose</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">Sequelize</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">CORS</span>
              </div>
            </div>
          </ScrollReveal>
          
          {/* Specialized */}
          <ScrollReveal className="glass-card p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-primary-fixed text-3xl">verified_user</span>
              <h3 className="font-headline-sm text-headline-sm">Tools & Advanced</h3>
            </div>
            <div className="space-y-4">
              <p className="font-body-md text-on-surface-variant">Deploying and running apps in production: Linux VPS, Nginx, PM2 and SSL.</p>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary-fixed scale-75">check_circle</span>
                  <span className="font-code-snippet text-primary-fixed min-w-0 [overflow-wrap:anywhere]">VPS & Cloud (Hostinger/Vercel/Render)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary-fixed scale-75">check_circle</span>
                  <span className="font-code-snippet text-primary-fixed min-w-0 [overflow-wrap:anywhere]">RBAC, OTP & Payment Integration</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary-fixed scale-75">check_circle</span>
                  <span className="font-code-snippet text-primary-fixed min-w-0 [overflow-wrap:anywhere]">Fawry Payments, Firebase & Cloudinary</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-on-secondary-container text-secondary-container rounded-full text-xs font-label-caps">Git/GitHub</span>
                <span className="px-3 py-1 bg-on-secondary-container text-secondary-container rounded-full text-xs font-label-caps">AI Integration</span>
                <span className="px-3 py-1 bg-on-secondary-container text-secondary-container rounded-full text-xs font-label-caps">Postman</span>
              </div>
            </div>
          </ScrollReveal>
          
          {/* AI Integration */}
          <ScrollReveal className="glass-card p-8 rounded-xl space-y-6">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-secondary text-3xl">psychology</span>
              <h3 className="font-headline-sm text-headline-sm">AI Integration</h3>
            </div>
            <div className="space-y-4">
              <p className="font-body-md text-on-surface-variant">Bringing AI features into real products, backed by a B.Sc. in Artificial Intelligence.</p>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-secondary scale-75">check_circle</span>
                  <span className="font-code-snippet text-secondary min-w-0 [overflow-wrap:anywhere]">Google Gemini API (in-app customer assistant)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-secondary scale-75">check_circle</span>
                  <span className="font-code-snippet text-secondary min-w-0 [overflow-wrap:anywhere]">OCR-based Egyptian national ID verification</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-secondary scale-75">check_circle</span>
                  <span className="font-code-snippet text-secondary min-w-0 [overflow-wrap:anywhere]">Academic ML foundation (Python, TensorFlow, Scikit-Learn)</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">Python</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">Prompt Engineering</span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-label-caps">HCIA-AI</span>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default Skills;
