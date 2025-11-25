import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Users,
  Star,
  Trophy,
  CheckCircle,
  Video,
  PenTool,
  Laptop,
  Globe,
  BarChart,
  Award,
} from "lucide-react";

import { heroImage1, heroImage2 } from "../assets";

// ================= DATA ARRAYS =================
const features = [
  {
    icon: BookOpen,
    title: "Expert-Led Courses",
    desc: "Learn from industry professionals with years of real-world experience.",
  },
  {
    icon: GraduationCap,
    title: "Certified Programs",
    desc: "Earn globally recognized certificates after completing courses.",
  },
  {
    icon: Users,
    title: "Community Learning",
    desc: "Join thousands of learners, share ideas, and grow together.",
  },
  {
    icon: Video,
    title: "High-Quality Video Lessons",
    desc: "Stream HD lessons anytime on any device.",
  },
];

const popularCourses = [
  {
    icon: Laptop,
    title: "Full-Stack Web Development",
    level: "Beginner to Advanced",
    duration: "6 Months",
  },
  {
    icon: PenTool,
    title: "UI/UX Design Essentials",
    level: "Beginner",
    duration: "3 Months",
  },
  {
    icon: Globe,
    title: "Digital Marketing Mastery",
    level: "Intermediate",
    duration: "4 Months",
  },
  {
    icon: BarChart,
    title: "Data Analytics & Visualization",
    level: "Intermediate",
    duration: "5 Months",
  },
];

const testimonials = [
  {
    name: "Sophia Daniels",
    feedback:
      "This platform changed my life. I landed a remote job 2 months after completing the web development program!",
    rating: 5,
    img: "https://i.pravatar.cc/200",
  },
  {
    name: "Michael Adeyemi",
    feedback:
      "The video courses are high-quality and instructors actually explain the WHY behind every concept.",
    rating: 5,
    img: "https://i.pravatar.cc/150",
  },
  {
    name: "Chloe Carter",
    feedback:
      "I love how organized the dashboard is. I finished 3 certifications this year alone.",
    rating: 4,
    img: "https://i.pravatar.cc/350",
  },
];

const faqs = [
  {
    q: "Are the courses beginner-friendly?",
    a: "Yes! Many of our courses are designed for complete beginners and require no prior experience.",
  },
  {
    q: "Do I get a certificate?",
    a: "Yes. Every completed course includes a downloadable, shareable certificate.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Absolutely. All lessons are self-paced and available 24/7.",
  },
  {
    q: "Are there free courses?",
    a: "We offer a large selection of free courses for all registered students.",
  },
];

const stats = [
  { number: "120K+", label: "Active Students" },
  { number: "480+", label: "Expert Mentors" },
  { number: "1.2K+", label: "Courses" },
  { number: "98%", label: "Satisfaction Rate" },
];

// ================= LANDING PAGE COMPONENT =================
function LandingPage() {
  return (
    <div className="overflow-x-hidden w-full bg-white text-gray-900">
      {/* ================= HERO SECTION ================= */}
      <section className="pt-10 xl:pt-36 pb-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-white relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6 flex flex-col xl:flex-row items-center gap-12">
          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
              Upgrade Your Skills with{" "}
              <span className="text-blue-600">World-Class Learning</span>
            </h1>
            <p className="mt-6 text-lg text-gray-700 max-w-xl">
              Learn from experts, build real projects, and join a thriving
              community of students improving their careers every day.
            </p>

            <div className="flex items-center gap-4 mt-8">
              <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">
                Get Started
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                Browse Courses
              </button>
            </div>

            {/* Small CTA cards */}
            <div className="mt-8 flex items-center gap-4 max-w-md">
              <div className="bg-white rounded-lg p-4 shadow flex items-center gap-3">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <div>
                  <p className="text-sm text-gray-500">Top Rated</p>
                  <p className="font-semibold whitespace-nowrap">Expert Instructors</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <div>
                  <p className="text-sm text-gray-500">Guaranteed</p>
                  <p className="font-semibold whitespace-nowrap">Certificate of Completion</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ILLUSTRATION / MOCKUP */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex justify-center relative"
          >
            {/* <img
              src={heroImage1}
              alt="Education Illustration"
              className="w-full rounded-lg opacit0 object-cover"
            /> */}

            <motion.img
              initial={{ opacity: 1, y: 20 }}
              animate={{
                opacity: 1,
                y: [0, -20, 0], // bounce movement ONLY
              }}
              transition={{
                duration: 2.2,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
              }}
              src={heroImage1}
              alt="Education Illustration"
              className="w-full h-full object-cover rounded-lg "
            />
          </motion.div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-[1300px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Why Choose Us?
          </h2>
          <p className="text-gray-600 text-center mt-2 mb-12 max-w-2xl mx-auto">
            Our platform is built to deliver the highest quality learning
            experience.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {features.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-sm transition"
              >
                <item.icon className="w-10 h-10 text-blue-600" />
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-600 mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR COURSES SECTION ================= */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-[1300px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
            Popular Courses
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">
            Explore our most in-demand programs chosen by learners worldwide.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {popularCourses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.06 }}
                className="bg-white p-6 rounded-xl shadow hover:shadow-sm border border-gray-100 transition"
              >
                <course.icon className="w-10 h-10 text-indigo-600" />
                <h3 className="mt-4 text-xl font-semibold">{course.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{course.level}</p>
                <p className="text-gray-500 text-sm">
                  Duration: {course.duration}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                    Enroll
                  </button>
                  <button className="px-4 py-2 border border-gray-200 rounded-md">
                    Preview
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="py-24 bg-blue-600 text-white">
        <div className="max-w-[1300px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3 className="text-4xl font-bold">{stat.number}</h3>
              <p className="text-lg mt-2 opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-[1300px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
            What Our Students Say
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">
            Real feedback from students who transformed their careers.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-gray-50 rounded-xl p-8 shadow-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{t.name}</h4>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s < t.rating ? "text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-700">“{t.feedback}”</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1300px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white p-6 rounded-xl shadow"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-24 bg-indigo-600 text-white text-center">
        <div className="max-w-[1300px] mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="max-w-2xl mx-auto text-lg opacity-90 mb-8">
            Join thousands of learners who have upskilled and found better jobs.
            Start your journey today.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition">
              Get Started
            </button>
            <button className="px-6 py-3 border border-white rounded-lg hover:bg-white/10 transition">
              Browse Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default LandingPage;
