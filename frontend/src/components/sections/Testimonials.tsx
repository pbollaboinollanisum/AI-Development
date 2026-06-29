import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';

const testimonials = [
  {
    content: "Since switching to Paper Trading, my order execution time has dropped significantly. The intuitive interface makes it easy to monitor my entire portfolio at a glance.",
    author: "Sarah Jenkins",
    role: "Day Trader",
    initials: "SJ"
  },
  {
    content: "The advanced charting tools are phenomenal. Being able to set custom alerts based on complex technical indicators has completely changed my trading strategy.",
    author: "Michael Chen",
    role: "Quantitative Analyst",
    initials: "MC"
  },
  {
    content: "Security was my biggest concern when choosing a new platform. Paper Trading's transparent security practices and robust authentication give me complete peace of mind.",
    author: "Elena Rodriguez",
    role: "Long-term Investor",
    initials: "ER"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <SectionTitle 
          title="Loved by traders worldwide" 
          subtitle="Don't just take our word for it. Here's what our community has to say about their experience."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
