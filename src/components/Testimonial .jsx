// Testimonial Card
const Testimonial = ({ text, author, role }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <i key={star} className="fas fa-star text-amber-500 mr-1"></i>
        ))}
      </div>
      <p className="text-amber-700 italic mb-6">"{text}"</p>
      <div>
        <h4 className="font-semibold text-amber-900">{author}</h4>
        <p className="text-amber-600 text-sm">{role}</p>
      </div>
    </div>
  );
};

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "The best coffee I've ever had! The atmosphere is cozy and the staff is incredibly friendly.",
      author: "Sarah Johnson",
      role: "Regular Customer",
    },
    {
      id: 2,
      text: "As a coffee enthusiast, I can confidently say that Brew Haven serves exceptional quality coffee. Their beans are always fresh and expertly roasted.",
      author: "Michael Chen",
      role: "Coffee Blogger",
    },
    {
      id: 3,
      text: "I stop by Brew Haven every morning before work. Their latte art is impressive and the coffee consistently delicious.",
      author: "Emily Rodriguez",
      role: "Local Business Owner",
    },
  ];

  return (
    <section className="py-16 bg-amber-800 text-amber-50">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">What Our Customers Say</h2>
          <div className="w-20 h-1 bg-amber-200 mx-auto mt-4"></div>
        </div>

        {/* Grid of Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Testimonial
              key={testimonial.id}
              text={testimonial.text}
              author={testimonial.author}
              role={testimonial.role}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
