'use client';

import { motion } from 'framer-motion';
import { Container, Card, Button } from '@/components/ui';
import { Partner, Initiative } from '@/types';
import { strategicPartners, upcomingInitiatives } from '@/data/partners';
import { containerVariants, itemVariants } from '@/lib/animations';

interface MovementLayerProps {
  philosophy?: {
    title: string;
    description: string;
    principles: string[];
  };
  mission?: string;
  vision?: string;
  partners?: Partner[];
  initiatives?: Initiative[];
  showPartnerProgram?: boolean;
  isNFCUser?: boolean;
}

const defaultPhilosophy = {
  title: "The Infrastructure Movement",
  description: "Building the foundation for how humanity will live, work, and thrive in the next century.",
  principles: [
    "Systems thinking over siloed solutions",
    "Human-centered design at every scale", 
    "Security and sustainability as core values"
  ]
};

export function MovementLayer({
  philosophy = defaultPhilosophy,
  mission = "To architect the infrastructure that enables human flourishing—bridging the digital and physical worlds with security, sustainability, and strategic vision.",
  vision = "A world where technology serves humanity, where spaces inspire growth, where security enables freedom, and where strategic thinking creates lasting value.",
  partners = strategicPartners,
  initiatives = upcomingInitiatives,
  showPartnerProgram = false,
  isNFCUser = false
}: MovementLayerProps) {

  return (
    <section className="py-32 bg-black" id="movement">
      <Container size="xl" className="px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-24"
        >
          {/* Movement Header */}
          <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              {philosophy.title}
            </h2>
            <p className="text-xl text-gray-400">
              {philosophy.description}
            </p>
            
            <div className="inline-flex items-center px-4 py-2 bg-yellow-500/10 rounded-full border border-yellow-500/20">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2" />
              <span className="text-sm text-yellow-500">Invitation-Only Network</span>
            </div>
          </motion.div>

          {/* Core Principles */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h3 className="text-2xl font-bold text-center text-yellow-500">
              Core Principles
            </h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {philosophy.principles.map((principle, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                >
                  <Card variant="glass" padding="lg" className="h-full hover:border-yellow-500/20 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm text-yellow-500 font-bold">
                          {index + 1}
                        </span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        {principle}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mission & Vision */}
          <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card variant="elevated" padding="lg">
              <h3 className="text-xl font-bold mb-4 text-yellow-500 flex items-center gap-2">
                <span>🎯</span>
                <span>Mission</span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {mission}
              </p>
            </Card>

            <Card variant="elevated" padding="lg">
              <h3 className="text-xl font-bold mb-4 text-yellow-500 flex items-center gap-2">
                <span>🔮</span>
                <span>Vision</span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {vision}
              </p>
            </Card>
          </motion.div>

          {/* Strategic Partners */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center text-yellow-500">
              Strategic Partners
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {partners.slice(0, 6).map((partner, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                >
                  <Card variant="elevated" padding="lg" className="h-full hover:border-yellow-500/20 transition-all duration-300">
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {partner.name}
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">
                      {partner.description}
                    </p>
                    <span className="text-xs px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded">
                      {partner.type}
                    </span>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Initiatives */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center text-yellow-500">
              Strategic Initiatives
            </h3>
            <div className="space-y-4 max-w-4xl mx-auto">
              {initiatives.map((initiative, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                >
                  <Card variant="elevated" padding="lg" className="hover:border-yellow-500/20 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-1">
                          {initiative.title}
                        </h4>
                        <p className="text-sm text-gray-400">
                          {initiative.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded">
                          {initiative.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          {initiative.timeline}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Join CTA */}
          <motion.div variants={itemVariants} className="text-center pt-16">
            <Card variant="glass" padding="xl" className="max-w-3xl mx-auto border-yellow-500/20">
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-yellow-500">
                Ready to Shape the Future?
              </h3>
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                This movement is for strategic leaders who understand that the future is something we architect together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="primary" 
                  size="lg"
                  className="cursor-pointer"
                  onClick={() => {
                    const contactSection = document.querySelector('#contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Request Partnership
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="cursor-pointer"
                  onClick={() => {
                    const movementSection = document.querySelector('#movement');
                    if (movementSection) {
                      movementSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Learn More
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
