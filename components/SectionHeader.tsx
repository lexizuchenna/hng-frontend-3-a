export default function SectionHeader({ title }: { title: string }) {
  return (
    <section className="section-header">
      <h2>{title}</h2>
    </section>
  );
}
