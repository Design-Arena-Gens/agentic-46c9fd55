'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:aftab.sre@example.com?subject=Contact from ${formData.name}&body=${formData.message}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-teal-400">Aftab</div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-300 hover:text-teal-400 transition-colors">About</a>
              <a href="#experience" className="text-slate-300 hover:text-teal-400 transition-colors">Experience</a>
              <a href="#skills" className="text-slate-300 hover:text-teal-400 transition-colors">Skills</a>
              <a href="#projects" className="text-slate-300 hover:text-teal-400 transition-colors">Projects</a>
              <a href="#contact" className="text-slate-300 hover:text-teal-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Hi, I'm <span className="text-teal-400">Aftab</span>
            </h1>
            <p className="text-2xl md:text-3xl text-slate-300 mb-4">
              SRE & DevOps Engineer
            </p>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-8">
              Passionate about building reliable, scalable infrastructure and automating everything. 
              Specializing in cloud platforms, container orchestration, and CI/CD pipelines.
            </p>
            <div className="flex justify-center gap-4">
              <a 
                href="#contact" 
                className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Get In Touch
              </a>
              <a 
                href="#projects" 
                className="border-2 border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-teal-400 mb-4">Who I Am</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                I'm a Site Reliability Engineer and DevOps specialist with extensive experience in designing, 
                implementing, and maintaining highly available systems. My passion lies in bridging the gap 
                between development and operations, ensuring smooth deployments and optimal system performance.
              </p>
              <p className="text-slate-300 leading-relaxed">
                With a strong foundation in both software development and infrastructure management, I bring 
                a holistic approach to solving complex technical challenges. I believe in automation, 
                monitoring, and continuous improvement as the keys to successful operations.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-teal-400 mb-4">What I Do</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">▹</span>
                  <span>Design and implement scalable cloud infrastructure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">▹</span>
                  <span>Build and maintain CI/CD pipelines for rapid deployment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">▹</span>
                  <span>Implement monitoring and alerting systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">▹</span>
                  <span>Automate infrastructure provisioning and configuration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">▹</span>
                  <span>Optimize system performance and reliability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">▹</span>
                  <span>Implement security best practices and compliance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Experience</h2>
          <div className="space-y-8">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-colors">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-teal-400">Senior SRE Engineer</h3>
                  <p className="text-slate-300 text-lg">Tech Company</p>
                </div>
                <span className="text-slate-400 mt-2 md:mt-0">2021 - Present</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Led infrastructure migration to Kubernetes, improving deployment speed by 60%</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Implemented comprehensive monitoring with Prometheus and Grafana</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Reduced incident response time by 40% through improved alerting and runbooks</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-colors">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-teal-400">DevOps Engineer</h3>
                  <p className="text-slate-300 text-lg">Software Solutions Inc.</p>
                </div>
                <span className="text-slate-400 mt-2 md:mt-0">2019 - 2021</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Built CI/CD pipelines using Jenkins and GitLab CI</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Automated infrastructure provisioning with Terraform and Ansible</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Managed AWS infrastructure for multiple production environments</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-colors">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-teal-400">Systems Administrator</h3>
                  <p className="text-slate-300 text-lg">Enterprise Corp</p>
                </div>
                <span className="text-slate-400 mt-2 md:mt-0">2017 - 2019</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Maintained Linux servers and network infrastructure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Implemented backup and disaster recovery solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Provided technical support and troubleshooting for production systems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Skills & Technologies</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-teal-400 mb-4">Cloud Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {['AWS', 'Azure', 'Google Cloud', 'DigitalOcean'].map(skill => (
                  <span key={skill} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-teal-400 mb-4">Container & Orchestration</h3>
              <div className="flex flex-wrap gap-2">
                {['Docker', 'Kubernetes', 'Helm', 'Docker Compose'].map(skill => (
                  <span key={skill} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-teal-400 mb-4">CI/CD</h3>
              <div className="flex flex-wrap gap-2">
                {['Jenkins', 'GitLab CI', 'GitHub Actions', 'ArgoCD', 'CircleCI'].map(skill => (
                  <span key={skill} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-teal-400 mb-4">Infrastructure as Code</h3>
              <div className="flex flex-wrap gap-2">
                {['Terraform', 'Ansible', 'CloudFormation', 'Pulumi'].map(skill => (
                  <span key={skill} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-teal-400 mb-4">Monitoring & Logging</h3>
              <div className="flex flex-wrap gap-2">
                {['Prometheus', 'Grafana', 'ELK Stack', 'Datadog', 'New Relic'].map(skill => (
                  <span key={skill} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-teal-400 mb-4">Programming & Scripting</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Bash', 'Go', 'JavaScript', 'YAML'].map(skill => (
                  <span key={skill} className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-all hover:transform hover:scale-105">
              <h3 className="text-2xl font-semibold text-teal-400 mb-3">Kubernetes Auto-Scaling Platform</h3>
              <p className="text-slate-300 mb-4">
                Designed and implemented a custom auto-scaling solution for Kubernetes clusters that reduced 
                infrastructure costs by 35% while maintaining 99.9% uptime.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Kubernetes', 'Go', 'Prometheus', 'AWS'].map(tech => (
                  <span key={tech} className="bg-slate-900 text-teal-400 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-all hover:transform hover:scale-105">
              <h3 className="text-2xl font-semibold text-teal-400 mb-3">Multi-Cloud Infrastructure Framework</h3>
              <p className="text-slate-300 mb-4">
                Built a Terraform-based framework for deploying applications across AWS, Azure, and GCP, 
                enabling seamless multi-cloud operations.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Terraform', 'AWS', 'Azure', 'GCP'].map(tech => (
                  <span key={tech} className="bg-slate-900 text-teal-400 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-all hover:transform hover:scale-105">
              <h3 className="text-2xl font-semibold text-teal-400 mb-3">Automated Incident Response System</h3>
              <p className="text-slate-300 mb-4">
                Created an intelligent incident response system that automatically diagnoses and resolves 
                common production issues, reducing MTTR by 50%.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Prometheus', 'PagerDuty', 'Ansible'].map(tech => (
                  <span key={tech} className="bg-slate-900 text-teal-400 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-teal-500 transition-all hover:transform hover:scale-105">
              <h3 className="text-2xl font-semibold text-teal-400 mb-3">GitOps Deployment Pipeline</h3>
              <p className="text-slate-300 mb-4">
                Implemented a complete GitOps workflow using ArgoCD and Flux, enabling declarative 
                infrastructure management and automated deployments.
              </p>
              <div className="flex flex-wrap gap-2">
                {['ArgoCD', 'Flux', 'Kubernetes', 'GitLab'].map(tech => (
                  <span key={tech} className="bg-slate-900 text-teal-400 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Get In Touch</h2>
          <div className="bg-slate-900/50 p-8 rounded-lg border border-slate-700">
            <p className="text-slate-300 text-center mb-8">
              I'm always interested in hearing about new opportunities, challenging projects, 
              or just connecting with fellow engineers. Feel free to reach out!
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
            <div className="mt-8 flex justify-center gap-6">
              <a 
                href="https://www.linkedin.com/in/aftab-sre-devops/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-teal-400 transition-colors"
              >
                LinkedIn
              </a>
              <a 
                href="https://github.com/aftab" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-teal-400 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-700">
        <div className="max-w-7xl mx-auto text-center text-slate-400">
          <p>&copy; 2025 Aftab. Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
