const Testimonial = require('./models/Testimonial');

const SAMPLE_TESTIMONIALS = [
  { name: 'Aarav Shah', role: 'Weekly Customer', rating: 5, message: 'The vegetables arrive crisp and clean every time. Greenly has made our weekly grocery shopping much easier.' },
  { name: 'Diya Patel', role: 'Home Chef', rating: 5, message: 'I love the quality and clear pricing. The fruits taste fresh, and delivery has always been on time.' },
  { name: 'Rohan Mehta', role: 'Fitness Enthusiast', rating: 5, message: 'The organic selection is excellent. My cart and orders stay saved securely, which makes repeat shopping very convenient.' },
  { name: 'Ishita Desai', role: 'Working Professional', rating: 4, message: 'The website is simple to use, checkout is quick, and the produce quality is much better than nearby stores.' },
  { name: 'Kabir Joshi', role: 'Greenly Member', rating: 5, message: 'Fast service, helpful product details, and reliable freshness. Greenly is now my first choice for fruits and vegetables.' },
  { name: 'Meera Kapoor', role: 'Family Shopper', rating: 5, message: 'My family enjoys the seasonal fruits, and I appreciate the easy replacement support whenever it is needed.' }
];

async function seedTestimonials() {
  const count = await Testimonial.countDocuments();
  if (count === 0) await Testimonial.insertMany(SAMPLE_TESTIMONIALS);
}

module.exports = seedTestimonials;
