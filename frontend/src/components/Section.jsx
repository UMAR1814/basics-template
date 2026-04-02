import React from 'react';

export default function Section() {
  return (
    <section id="about" className="w-full bg-gray-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About <span className="bg-linear-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              I'm a passionate full-stack developer specializing in the MERN stack. With expertise in building scalable applications, I transform ideas into powerful digital solutions.
            </p>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Whether it's creating responsive frontends with React or building robust backend APIs with Node.js and Express, I bring creativity and technical excellence to every project.
            </p>
          </div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '30+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
              { number: '100%', label: 'Code Quality' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-linear-to-br from-purple-900/30 to-purple-900/10 border border-purple-500/30 hover:border-purple-500/60 transition duration-300"
              >
                <p className="text-3xl font-bold bg-linear-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
