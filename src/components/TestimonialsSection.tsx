import { Star, Quote, Users, TrendingUp, Award } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Professional Trader',
      image: 'SJ',
      rating: 5,
      text: 'This platform has completely transformed my trading experience. The speed and reliability are unmatched. I\'ve been able to execute complex strategies with ease.',
    },
    {
      name: 'Michael Chen',
      role: 'Crypto Investor',
      image: 'MC',
      rating: 5,
      text: 'The analytics tools are incredibly powerful. I can make informed decisions based on real-time data and insights. Best trading platform I\'ve used.',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Day Trader',
      image: 'ER',
      rating: 5,
      text: 'Lightning-fast execution and excellent customer support. The mobile app keeps me connected to the markets wherever I go. Highly recommended!',
    },
    {
      name: 'David Park',
      role: 'Investment Advisor',
      image: 'DP',
      rating: 5,
      text: 'Security features are top-notch. I feel confident recommending this platform to my clients. The insurance and cold storage give peace of mind.',
    },
    {
      name: 'Lisa Thompson',
      role: 'Portfolio Manager',
      image: 'LT',
      rating: 5,
      text: 'Managing multiple portfolios has never been easier. The advanced features and low fees make it perfect for professional use.',
    },
    {
      name: 'James Wilson',
      role: 'Crypto Enthusiast',
      image: 'JW',
      rating: 5,
      text: 'Started as a complete beginner and the platform made it so easy to learn. The educational resources and intuitive interface are fantastic.',
    },
  ];

  const stats = [
    { icon: Users, value: '5M+', label: 'Active Traders' },
    { icon: TrendingUp, value: '$2.4T', label: 'Trading Volume' },
    { icon: Award, value: '4.9/5', label: 'User Rating' },
  ];

  return (
    <div className="bg-slate-900 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-emerald-400" />
            Trusted by Millions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Traders Say
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Join thousands of satisfied traders who trust us with their crypto investments
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 text-center hover:border-emerald-500/50 transition-all hover:scale-105"
            >
              <div className="inline-flex w-16 h-16 rounded-full bg-emerald-500/10 items-center justify-center mb-4">
                <stat.icon className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-slate-600 transition-all hover:scale-105"
            >
              <Quote className="w-10 h-10 text-cyan-500/30 mb-4" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-slate-300 mb-6 leading-relaxed">
                {testimonial.text}
              </p>

              <div className="flex items-center gap-3 pt-6 border-t border-slate-700/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-white">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-slate-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              Trusted & Certified
            </h3>
            <p className="text-slate-400">
              Licensed and regulated by leading financial authorities
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['ISO 27001', 'SOC 2', 'GDPR', 'AML/KYC'].map((cert, i) => (
              <div
                key={i}
                className="bg-slate-900/50 rounded-xl p-6 text-center hover:bg-slate-800/50 transition-colors"
              >
                <Award className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                <div className="text-white font-semibold">{cert}</div>
                <div className="text-slate-400 text-xs mt-1">Certified</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
