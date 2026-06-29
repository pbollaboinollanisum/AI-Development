import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';

const reasons = [
  {
    title: 'Low Latency',
    description: 'Execute trades in milliseconds. Our infrastructure is co-located with major exchanges.',
  },
  {
    title: 'Secure Platform',
    description: 'Bank-level security protocols ensure your funds and personal data are always protected.',
  },
  {
    title: 'Modern UI',
    description: 'An intuitive, clean interface that makes complex trading strategies simple to execute.',
  },
  {
    title: 'Responsive Design',
    description: 'Trade seamlessly across all your devices, from your desktop setup to your mobile phone.',
  },
  {
    title: 'Reliable Infrastructure',
    description: '99.99% uptime guarantee. Our systems are built to handle extreme market volatility.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <SectionTitle 
              title="Why choose Paper Trading?" 
              subtitle="We've built our platform from the ground up to solve the most common frustrations traders face."
              align="left"
            />
            
            <div className="space-y-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{reason.title}</h4>
                    <p className="text-gray-600">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            {/* Abstract visual representation instead of an image */}
            <div className="aspect-square rounded-3xl bg-gray-900 relative overflow-hidden p-8 flex flex-col justify-between">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/40 via-gray-900 to-gray-900"></div>
              
              <div className="relative z-10">
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-sm font-medium border border-blue-500/30 mb-6">
                  Platform Metrics
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Engineered for Performance</h3>
              </div>
              
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                  <div className="text-3xl font-bold text-white mb-1">&lt; 5ms</div>
                  <div className="text-gray-400 text-sm">Execution Speed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                  <div className="text-3xl font-bold text-white mb-1">99.99%</div>
                  <div className="text-gray-400 text-sm">Uptime Guarantee</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                  <div className="text-3xl font-bold text-white mb-1">AES-256</div>
                  <div className="text-gray-400 text-sm">Encryption Standard</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                  <div className="text-3xl font-bold text-white mb-1">24/7</div>
                  <div className="text-gray-400 text-sm">System Monitoring</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
