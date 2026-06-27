import { Container } from '../ui/Container';

const stats = [
  { value: '1M+', label: 'Active Traders' },
  { value: '50M+', label: 'Daily Orders' },
  { value: '10K+', label: 'Listed Stocks' },
  { value: '99.99%', label: 'Platform Availability' },
];

export function Statistics() {
  return (
    <section className="py-16 bg-blue-600 text-white">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-blue-500/50">
          {stats.map((stat, index) => (
            <div key={index} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</div>
              <div className="text-blue-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
