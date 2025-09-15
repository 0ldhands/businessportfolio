import React from 'react';
import { Code, Palette, Zap, Users } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    {
      icon: <Palette size={32} />,
      title: 'UI/UX Design',
      description: 'Creating intuitive and beautiful user interfaces with a focus on user experience.'
    },
    {
      icon: <Code size={32} />,
      title: 'Frontend Development',
      description: 'Building responsive websites using modern technologies like React, TypeScript, and Tailwind CSS.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance Optimization',
      description: 'Ensuring fast loading times and smooth interactions across all devices.'
    },
    {
      icon: <Users size={32} />,
      title: 'Collaboration',
      description: 'Working effectively with teams, clients, and stakeholders to deliver exceptional results.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm a passionate web designer with over 5 years of experience creating digital experiences 
              that are both beautiful and functional. My approach combines aesthetic sensibility with 
              technical expertise to deliver solutions that exceed expectations.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              When I'm not designing, you can find me exploring new technologies, contributing to open-source 
              projects, or sharing knowledge with the design community.
            </p>
            <button className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-105">
              Download Resume
            </button>
          </div>

          <div className="space-y-8">
            {skills.map((skill, index) => (
              <div
                key={skill.title}
                className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-blue-600 flex-shrink-0">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {skill.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;