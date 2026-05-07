import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "CEO at FintechFlow",
      text: "Devonix transformed our platform. Their AI integration shaved off hours of manual processing time. Highy recommended!",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Michael Chen",
      role: "Founder of SkyByte",
      text: "The team is incredibly talented. They delivered a high-performance web app that handled our launch traffic seamlessly.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=michael"
    },
    {
      name: "Elena Rodriguez",
      role: "Product Manager at EcoSmart",
      text: "Professionalism and innovation rolled into one. Devonix is our go-to agency for all things tech and strategy.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=elena"
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-semibold tracking-widest text-blue-500 uppercase mb-4">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-zinc-950 dark:text-white mb-4">What Our Clients Say</h3>
            <p className="text-zinc-700 dark:text-zinc-500 max-w-2xl mx-auto">
              We've helped hundreds of businesses redefine their digital presence. Here's feedback from some of our partners.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl relative shadow-sm dark:shadow-none"
            >
              <Quote className="absolute top-6 right-8 text-zinc-200 dark:text-zinc-800 w-12 h-12" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                ))}
              </div>

              <p className="text-zinc-600 dark:text-zinc-300 mb-8 italic">"{review.text}"</p>

              <div className="flex items-center gap-4">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full border-2 border-zinc-200 dark:border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-zinc-900 dark:text-white font-bold text-sm">{review.name}</h4>
                  <p className="text-zinc-500 text-xs">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
