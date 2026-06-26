import { Section } from '../components/ui';

export default function Vision() {
  return (
    <div>
      <div className="bg-gray-50 dark:bg-[#050505] py-16 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">Our Vision & Future</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Pioneering the future of digital creativity and AI integration in Africa.
          </p>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-10 rounded-3xl shadow-sm dark:shadow-none">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Long-Term Goals</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              Our ultimate goal is to become the leading digital creativity and AI web design brand in Africa. We aim to establish a network of creative hubs where innovation meets practical application, setting new standards for digital excellence globally.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-10 rounded-3xl shadow-sm dark:shadow-none">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Digital Innovation & AI Adoption</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              The digital landscape is evolving rapidly, and we are at the forefront of this change. By heavily investing in Artificial Intelligence, we are transitioning from traditional development to intelligent, self-optimizing digital solutions.
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-3 ml-4">
              <li>Integrating AI-driven user experiences.</li>
              <li>Automating creative workflows for faster delivery.</li>
              <li>Developing intelligent systems for scalable business growth.</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 p-10 rounded-3xl shadow-sm dark:shadow-none">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Empowering Young Creatives</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              We believe the future belongs to those who build it. Through our specialized training programs in Graphics Design and AI Web Design, we are dedicated to equipping the next generation of creatives with the high-income skills needed to thrive in the modern digital economy. We are not just building a company; we are building a community of industry leaders.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
