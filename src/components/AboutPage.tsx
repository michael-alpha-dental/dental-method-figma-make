import { ArrowRight, Award, Users, Clock, Heart, Shield, Target, Sparkles, CheckCircle2, Phone, Star, GraduationCap, Briefcase, Book, UserCheck } from "lucide-react";
import { motion } from "motion/react";
import doctorImage from "figma:asset/7d766acb5ead3e96960a00b00e05371c21b223d3.png";
import teamImage from "figma:asset/082b7d2959c81a1ab823af40fd9e1e3e91b08a91.png";
import officeImage1 from "figma:asset/dc9e3e880a58f0ddf1eacf81ecaa15abc4f3f1bf.png";
import officeImage2 from "figma:asset/0034579750d384226bf409d86a65e2edc8a0db0c.png";
import officeImage3 from "figma:asset/33e36f97e08f15e9a85222395a117c8f6b32c7bb.png";
import galleryImage from "figma:asset/e23c5a2f5f3b31229d841ced19a229e957e6c240.png";

export function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in dental care, using state-of-the-art technology and proven techniques to deliver exceptional results."
    },
    {
      icon: Users,
      title: "Patient-Focused",
      description: "Your comfort, safety, and satisfaction are at the heart of everything we do. We treat every patient like family."
    },
    {
      icon: Clock,
      title: "Convenience",
      description: "Flexible scheduling with evening and weekend hours to accommodate your busy lifestyle."
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "Gentle, caring approach in a welcoming environment designed to put even anxious patients at ease."
    }
  ];

  const stats = [
    { number: "15+", label: "Years of Excellence" },
    { number: "10K+", label: "Happy Patients" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "25+", label: "Team Members" }
  ];

  const timeline = [
    {
      year: "2009",
      title: "Foundation",
      description: "The Dental Method opened its doors in Dallas with a vision to provide exceptional dental care."
    },
    {
      year: "2012",
      title: "Expansion",
      description: "Expanded our facility and added cutting-edge technology including digital imaging and CAD/CAM systems."
    },
    {
      year: "2016",
      title: "Innovation",
      description: "Introduced advanced cosmetic dentistry services and same-day crown technology."
    },
    {
      year: "2020",
      title: "Excellence Award",
      description: "Recognized as Dallas's premier dental practice for patient care and clinical excellence."
    },
    {
      year: "2024",
      title: "Continued Growth",
      description: "Serving over 10,000 patients with our expanded team of specialists and state-of-the-art facility."
    }
  ];

  const certifications = [
    "American Dental Association (ADA)",
    "Texas Dental Association",
    "Academy of General Dentistry",
    "American Academy of Cosmetic Dentistry",
    "International Congress of Oral Implantologists",
    "Invisalign Certified Provider"
  ];

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/95 to-zinc-950"></div>
          {/* Decorative elements */}
          <svg className="absolute top-20 right-0 w-96 h-96 opacity-10" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="180" fill="none" stroke="#D4AF7A" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">About The Dental Method</span>
            </div>
            
            <h1 className="text-white text-5xl md:text-7xl mb-8">
              Dallas&apos;s Premier
              <br />
              <span className="text-[#D4AF7A] italic">Dental Practice</span>
            </h1>

            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
              <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
              <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
            </div>

            <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl mx-auto mb-12">
              For over 15 years, we&apos;ve been transforming smiles and changing lives in the heart of Dallas. Our commitment to excellence, innovation, and compassionate care has made us the trusted choice for families throughout Texas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors flex items-center justify-center gap-2 group uppercase tracking-wider">
                Schedule a Visit
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <a
                href="tel:2145550123"
                className="px-10 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors flex items-center justify-center uppercase tracking-wider"
              >
                (214) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center border-l-2 border-[#D4AF7A] pl-6">
                <div className="text-[#D4AF7A] text-5xl mb-3">{stat.number}</div>
                <div className="text-zinc-400 uppercase tracking-wider text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-6 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 mb-6">
                <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Our Story</span>
              </div>
              
              <h2 className="text-zinc-950 text-4xl md:text-5xl mb-6">
                Built on Trust,
                <br />
                <span className="italic text-[#D4AF7A]">Driven by Excellence</span>
              </h2>

              <div className="space-y-4 text-zinc-700 leading-relaxed">
                <p>
                  The Dental Method was founded in 2009 with a simple yet powerful vision: to provide world-class dental care in an environment where patients feel valued, comfortable, and confident.
                </p>
                <p>
                  Dr. Sarah Stegall opened our doors after years of experience in both private practice and academic dentistry. She assembled a team of highly skilled professionals who share her commitment to clinical excellence and patient-centered care.
                </p>
                <p>
                  Today, our state-of-the-art facility in the heart of Dallas serves thousands of patients annually. We&apos;ve built our reputation on combining advanced technology with a warm, personalized approach that makes every visit comfortable and stress-free.
                </p>
                <p>
                  From routine cleanings to complex cosmetic procedures, we treat every patient with the same level of care and attention to detail. Because at The Dental Method, we don&apos;t just create beautiful smiles—we build lasting relationships.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <div className="aspect-[4/5] rounded-none overflow-hidden border-4 border-zinc-200 shadow-2xl">
                  <img
                    src={officeImage1}
                    alt="Modern dental office"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Decorative corner accents */}
                <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-[#D4AF7A]"></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-[#D4AF7A]"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet the Doctor Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative order-2 lg:order-1"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Decorative circular arc */}
              <div className="absolute -inset-8 md:-inset-12 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M 350 250 A 200 200 0 0 1 200 450"
                    stroke="url(#goldGradient)"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.6"
                  />
                  <path
                    d="M 360 250 A 210 210 0 0 1 200 460"
                    stroke="#D4AF7A"
                    strokeWidth="0.5"
                    fill="none"
                    opacity="0.3"
                  />
                  <circle cx="350" cy="250" r="3" fill="#D4AF7A" opacity="0.8" />
                  <circle cx="200" cy="450" r="3" fill="#D4AF7A" opacity="0.8" />
                  
                  <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF7A" />
                      <stop offset="100%" stopColor="#E5C89A" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              
              <div className="aspect-[3/4] rounded-sm overflow-hidden border border-zinc-200 relative shadow-2xl">
                <img
                  src={doctorImage}
                  alt="Dr. Daniel Stegall"
                  className="w-full h-full object-cover object-[80%_top]"
                />
              </div>
            </motion.div>

            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-block px-6 py-2 mb-6">
                <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Meet The Doctor</span>
              </div>
              <h2 className="text-zinc-950 mb-6 text-4xl md:text-5xl">
                Dr. Daniel Stegall, DDS
              </h2>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-zinc-300"></div>
                <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
                <div className="w-12 h-px bg-zinc-300"></div>
              </div>
              
              <p className="text-zinc-600 mb-6 leading-relaxed">
                With over 15 years of experience in cosmetic and restorative dentistry, Dr. Stegall is committed to providing exceptional care tailored to each patient&apos;s unique needs. His dedication to continuing education and advanced training ensures you receive the most current, effective treatments available.
              </p>
              
              <p className="text-zinc-600 mb-8 leading-relaxed">
                Dr. Stegall believes in building lasting relationships with his patients based on trust, transparency, and outstanding results. His gentle approach and attention to detail have earned him the loyalty of countless Dallas families.
              </p>

              {/* Credentials */}
              <div className="bg-zinc-50 border border-zinc-200 p-6 mb-8">
                <h3 className="text-zinc-950 text-xl mb-4">Education & Credentials</h3>
                <div className="space-y-3 text-zinc-700">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium">Doctor of Dental Surgery (DDS)</div>
                      <div className="text-sm text-zinc-600">UT Health Science Center San Antonio</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Book className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium">Advanced Cosmetic Dentistry Certification</div>
                      <div className="text-sm text-zinc-600">American Academy of Cosmetic Dentistry</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium">Invisalign Elite Provider</div>
                      <div className="text-sm text-zinc-600">Over 500 successful cases</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <UserCheck className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="font-medium">Member, American Dental Association</div>
                      <div className="text-sm text-zinc-600">Active member since 2009</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <div className="flex items-center gap-2 border border-[#D4AF7A]/30 px-5 py-3">
                  <GraduationCap className="text-[#D4AF7A]" size={20} />
                  <span className="text-zinc-700 text-sm">UT Health Science Center</span>
                </div>
                <div className="flex items-center gap-2 border border-[#D4AF7A]/30 px-5 py-3">
                  <Award className="text-[#D4AF7A]" size={20} />
                  <span className="text-zinc-700 text-sm">15+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2 border border-[#D4AF7A]/30 px-5 py-3">
                  <Heart className="text-[#D4AF7A]" size={20} />
                  <span className="text-zinc-700 text-sm">Patient-Focused Care</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-10 py-4 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors uppercase tracking-wider flex items-center justify-center gap-2 group">
                  Book Appointment
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </button>
                <a
                  href="tel:2145550123"
                  className="px-10 py-4 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors uppercase tracking-wider text-center flex items-center justify-center gap-2"
                >
                  <Phone size={18} />
                  (214) 555-0123
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team & Facility Photos */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Our Practice</span>
            </div>
            <h2 className="text-zinc-950 text-4xl md:text-5xl mb-6">
              State-of-the-Art Facility
            </h2>
            <p className="text-zinc-600 text-lg max-w-3xl mx-auto">
              Experience dental care in a modern, comfortable environment equipped with the latest technology.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="relative group overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-[4/5] overflow-hidden border border-zinc-200">
                <img
                  src={teamImage}
                  alt="Our welcoming team"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950/90 to-transparent p-6">
                <h3 className="text-white text-xl mb-1">Our Team</h3>
                <p className="text-zinc-300 text-sm">Dedicated professionals ready to serve you</p>
              </div>
            </motion.div>

            <motion.div
              className="relative group overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="aspect-[4/5] overflow-hidden border border-zinc-200">
                <img
                  src={officeImage2}
                  alt="Modern treatment room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950/90 to-transparent p-6">
                <h3 className="text-white text-xl mb-1">Treatment Rooms</h3>
                <p className="text-zinc-300 text-sm">Advanced technology for optimal care</p>
              </div>
            </motion.div>

            <motion.div
              className="relative group overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="aspect-[4/5] overflow-hidden border border-zinc-200">
                <img
                  src={officeImage3}
                  alt="Comfortable waiting area"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950/90 to-transparent p-6">
                <h3 className="text-white text-xl mb-1">Reception</h3>
                <p className="text-zinc-300 text-sm">Welcoming space designed for your comfort</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Our Core Values</span>
            </div>
            <h2 className="text-white text-4xl md:text-5xl mb-6">
              What Drives Us
            </h2>
            <p className="text-zinc-400 text-lg max-w-3xl mx-auto">
              Our values guide every decision we make and every interaction we have with our patients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  className="relative bg-zinc-900 border border-zinc-800 p-8 group hover:border-[#D4AF7A]/40 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-[#D4AF7A]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF7A]/20 transition-colors">
                      <Icon className="text-[#D4AF7A]" size={28} />
                    </div>
                    <div>
                      <h3 className="text-white text-2xl mb-3">{value.title}</h3>
                      <p className="text-zinc-400 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Our Journey</span>
            </div>
            <h2 className="text-zinc-950 text-4xl md:text-5xl mb-6">
              15 Years of Innovation
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="relative pl-12 pb-12 border-l-2 border-[#D4AF7A]/30 last:border-transparent last:pb-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 bg-[#D4AF7A] rotate-45"></div>
                
                <div className="bg-zinc-50 border border-zinc-200 p-6">
                  <div className="text-[#D4AF7A] text-sm uppercase tracking-wider mb-2">{item.year}</div>
                  <h3 className="text-zinc-950 text-2xl mb-3">{item.title}</h3>
                  <p className="text-zinc-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-6 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 mb-6">
                <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Credentials</span>
              </div>
              
              <h2 className="text-white text-4xl md:text-5xl mb-6">
                Recognized Excellence
              </h2>

              <p className="text-zinc-400 leading-relaxed mb-8">
                Our team maintains the highest professional standards through ongoing education and membership in leading dental organizations. We&apos;re committed to staying at the forefront of dental technology and techniques.
              </p>

              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#D4AF7A] flex-shrink-0 mt-1" size={20} />
                    <span className="text-zinc-300">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-zinc-800 border border-zinc-700 p-8 text-center">
                  <Award className="text-[#D4AF7A] mx-auto mb-4" size={40} />
                  <div className="text-white text-xl mb-2">ADA Certified</div>
                  <div className="text-zinc-500 text-sm">Since 2009</div>
                </div>
                <div className="bg-zinc-800 border border-zinc-700 p-8 text-center">
                  <Shield className="text-[#D4AF7A] mx-auto mb-4" size={40} />
                  <div className="text-white text-xl mb-2">TDA Member</div>
                  <div className="text-zinc-500 text-sm">Excellence Award</div>
                </div>
                <div className="bg-zinc-800 border border-zinc-700 p-8 text-center">
                  <Star className="text-[#D4AF7A] mx-auto mb-4" size={40} />
                  <div className="text-white text-xl mb-2">5-Star Rated</div>
                  <div className="text-zinc-500 text-sm">Patient Reviews</div>
                </div>
                <div className="bg-zinc-800 border border-zinc-700 p-8 text-center">
                  <Target className="text-[#D4AF7A] mx-auto mb-4" size={40} />
                  <div className="text-white text-xl mb-2">Invisalign</div>
                  <div className="text-zinc-500 text-sm">Elite Provider</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-[#D4AF7A]/10 border border-[#D4AF7A]/20 mb-6">
              <span className="text-[#D4AF7A] uppercase tracking-widest text-sm">Join Our Family</span>
            </div>
            
            <h2 className="text-white text-4xl md:text-5xl mb-6">
              Experience the Difference
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
              Discover why thousands of Dallas families trust us with their dental care. Schedule your appointment today and experience luxury dental care that&apos;s thoughtfully delivered.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors flex items-center justify-center gap-2 group uppercase tracking-wider">
                Book Your Visit
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <a
                href="tel:2145550123"
                className="px-10 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Phone size={20} />
                (214) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}