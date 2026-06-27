import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Trade Smarter.<br />
              <span className="text-blue-600">Invest Faster.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Experience lightning-fast execution, real-time market data, and advanced portfolio tracking on a platform built for modern investors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="primary" size="lg">Get Started</Button>
              <Button variant="outline" size="lg">Learn More</Button>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden">
                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" /></svg>
                  </div>
                ))}
              </div>
              <p>Trusted by over <span className="font-semibold text-gray-900">10,000+</span> traders</p>
            </div>
          </div>
          
          <div className="relative mt-12 lg:mt-0">
            {/* Hero Image Placeholder */}
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-tr from-blue-100 to-indigo-50 shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <svg className="w-32 h-32 text-blue-500/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 13h2.243a2 2 0 011.897 1.368l1.371 4.106a2 2 0 003.858 0l1.371-4.106A2 2 0 0115.637 13H21m-9-4v-4m0 0l-3 3m3-3l3 3" />
                </svg>
                <p className="text-blue-900/60 font-medium text-lg">Trading Interface Preview</p>
              </div>
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
