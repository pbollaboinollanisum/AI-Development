import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with abstract gradient */}
      <div className="absolute inset-0 bg-gray-900">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/20 blur-[100px] rounded-full transform translate-x-1/2 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-indigo-600/20 blur-[100px] rounded-full transform -translate-x-1/2 translate-y-1/4"></div>
      </div>
      
      <Container className="relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Start Trading?
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Join thousands of traders who are already executing smarter, faster trades on our next-generation platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" className="bg-white text-gray-900 hover:bg-gray-100 focus:ring-white">
            Register Now
          </Button>
          <Button variant="outline" size="lg" className="border-gray-600 text-white hover:bg-gray-800 focus:ring-gray-500">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
