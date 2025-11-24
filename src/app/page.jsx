import Hero from "./components/Hero";
import SectionCard from "./components/SectionCard";

export default function HomePage() {
  return (
    <div>
      <Hero />

      <section className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        <SectionCard title="Fast Delivery" desc="Super quick home delivery" />
        <SectionCard title="Best Products" desc="Quality guaranteed" />
        <SectionCard title="24/7 Support" desc="We are here to help" />
        <SectionCard title="Secure Payment" desc="Trusted and safe" />
      </section>
    </div>
  );
}
