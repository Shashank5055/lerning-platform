export default function Testimonial() {
  return (
    <section className="bg-gray-100 py-12 mt-12 rounded-lg shadow">
      <h2 className="text-2xl font-bold text-center mb-6">
        What Our Students Say
      </h2>
      <div className="grid md:grid-cols-2 gap-6 container mx-auto px-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <p>"The React course was amazing! I landed a job within 3 months."</p>
          <span className="block mt-2 font-semibold">- Alex Johnson</span>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p>"The community support is fantastic. The feedback system keeps me motivated."</p>
          <span className="block mt-2 font-semibold">- Priya Sharma</span>
        </div>
      </div>
    </section>
  );
}
