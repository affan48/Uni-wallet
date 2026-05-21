import { Button } from "@/components/ui/button";
import { ArrowRight, CircleCheck, Award, TrendingUp } from "lucide-react";

const benefits = [
  "No setup fees or hidden costs",
  "Free 30-day trial for universities",
  "Dedicated onboarding support",
  "24/7 customer support",
];

const CTASection = () => {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative rounded-[2.5rem] overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-primary" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
          
          {/* Decorative Blurs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />

          {/* Content */}
          <div className="relative z-10 px-8 py-20 md:px-16 md:py-28 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 mb-10">
              <Award className="w-4 h-4 text-gold" />
              <span className="text-sm font-semibold text-white">Limited Time Offer</span>
              <TrendingUp className="w-4 h-4 text-gold" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-8 max-w-4xl mx-auto leading-tight tracking-tight">
              Ready to Transform Your Campus Dining Experience?
            </h2>
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join 50+ universities that have already modernized their canteen operations with UniWallet.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-14">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2.5 text-white/90"
                >
                  <CircleCheck className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-sm md:text-base font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-5">
              <Button 
                size="xl" 
                className="bg-white text-primary hover:bg-white/95 font-bold shadow-2xl hover:shadow-white/20 group"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Button>
              <Button 
                size="xl" 
                variant="outline"
                className="border-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white/50 font-bold"
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
