import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { PersonaCard } from './components/PersonaCard';
import { StatCard } from './components/StatCard';
import { PriorityMatrix } from './components/PriorityMatrix';
import { ProcessOverview } from './components/ProcessOverview';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { InterviewQuotes } from './components/InterviewQuotes';
import {
  Users,
  Shield,
  DollarSign,
  Calendar,
  Search,
  MessageCircle,
  Map,
  CheckCircle,
  TrendingUp,
  Target,
  Lightbulb,
  Sparkles,
  HelpCircle,
  Palette,
  Layout,
  Zap,
  Smartphone,
  Instagram,
  Hotel,
  Pencil,
  FileText,
  Video,
  ShieldCheck
} from 'lucide-react';
import { Badge } from './components/ui/badge';
import { Card } from './components/ui/card';
import heroImage from 'figma:asset/0c016895fd82174f3e002dd9845a2a1de6299e3f.png';
import aishaImage from 'figma:asset/9e04870882c8c7f7030b679b08882aeb4a3cf68b.png';
import rohitImage from 'figma:asset/7e69a3bcaf31956f8fd9cf83d103b061db837a53.png';
import wireframesImage from 'figma:asset/e67b366d058dad122e32124aa71656d97febb24a.png';
import solutionImage from '../assets/solution.png';
import touchTargetsImage from '../assets/Touch Targets.png';
import colorContrastImage from '../assets/Color Contrast.png';
import userInterviewsImage from '../assets/user interviews.png';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-24 md:pb-32 px-4 lg:px-24 xl:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden shadow-lg"
          >
             <ImageWithFallback
               src={heroImage}
               alt="Friends traveling together"
               className="w-full h-[500px] object-cover"
               loading="eager"
             />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-center text-white px-6"
              >
                <h1 className="text-5xl md:text-6xl font-bold mb-4">Find your way,</h1>
                <h1 className="text-5xl md:text-6xl font-bold">with friends your way.</h1>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement & Solution Section */}
      <section className="py-32 md:py-48 px-4 lg:px-24 xl:px-32 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto space-y-24 md:space-y-40">
          {/* The Story Behind Tripsy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border-l-4 border-[#2171B5]"
          >
            <h3 className="font-bold mb-6" style={{ color: '#2171B5' }}>
              Tripsy Started With a Trip That Was Honestly a Pain to Plan
            </h3>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                I had a list of places I wanted to go. Ladakh. Spiti. Coorg. The problem wasn't planning — 
                it was that every time I brought it up, the trip would die in the group chat.
              </p>
              <p>
                Someone's busy that month. Someone's budget doesn't stretch that far. Someone wants a beach, 
                someone else wants mountains. The conversation goes quiet. Three weeks later someone posts a 
                meme in the same chat and everyone laughs and nobody mentions the trip again.
              </p>
              <p>
                That experience stayed with me. Later, while scrolling reels, a random thought hit me: 
                why wasn't there a better way to plan trips together? When I explored existing travel apps, 
                I realised they were great for booking, but not for planning with real people. 
                That gap became Tripsy.
              </p>
            </div>
          </motion.div>

          {/* Project Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl shadow-sm"
            style={{ backgroundColor: '#2171B5' }}
          >
            <h3 className="text-white font-bold mb-4">Project Overview</h3>
            <p className="text-white/90 leading-relaxed">Tripsy is a social travel platform designed to help solo travelers find trustworthy companions and plan trips together. Through extensive user research and iterative design, I created a solution that combines personality-driven matching with collaborative trip planning tools, addressing the core challenges faced by modern travelers seeking authentic shared experiences.</p>
          </motion.div>

          {/* Problem Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-blue-50/50"
          >
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Problem Statement</h3>
            <p className="text-gray-700 leading-relaxed">
              Solo travelers want authentic shared experiences but struggle to find safe,
              compatible companions and easy trip planning tools. Existing platforms are
              fragmented (forums, booking apps, social media) and lack trust-building and
              real-time chat features. This creates barriers for young travelers who want to
              explore the world together but face challenges in finding reliable companions
              and planning their adventures together.
            </p>
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-blue-50/50"
          >
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Solution</h3>

            {/* Image Placeholder */}
            <div className="mb-6 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl overflow-hidden">
              <div className="aspect-video flex items-center justify-center">
                 <ImageWithFallback
                   src={solutionImage}
                   alt="Tripsy platform interface"
                   className="w-full h-full object-cover"
                   loading="eager"
                 />
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Tripsy provides an all-in-one platform that combines three key elements: verified profile
              matching based on travel preferences and personality, collaborative trip planning tools with
              real-time chat, and community features that build trust and facilitate connections.
              By integrating these features into a single seamless experience, Tripsy eliminates the need
              for multiple apps and creates a safe, efficient way for solo travelers to find companions
              and plan adventures together.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <Shield className="w-8 h-8 mb-2" style={{ color: '#2171B5' }} />
                <h4 className="font-bold mb-1">Trust & Safety</h4>
                <p className="text-sm text-gray-600">Verified profiles and safety features</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <Users className="w-8 h-8 mb-2" style={{ color: '#2171B5' }} />
                <h4 className="font-bold mb-1">Smart Matching</h4>
                <p className="text-sm text-gray-600">Personality-driven companion finder</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <Map className="w-8 h-8 mb-2" style={{ color: '#2171B5' }} />
                <h4 className="font-bold mb-1">Trip Planning</h4>
                <p className="text-sm text-gray-600">Collaborative tools and real-time chat</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Overview Section */}
      <section className="py-24 md:py-32 px-4 lg:px-24 xl:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <ProcessOverview />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-20 pt-12 border-t border-gray-100"
          >
            <h4 className="text-gray-400 font-bold mb-8 text-xs uppercase tracking-[0.2em] text-center">Toolkit & Technologies</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'Pen + paper', desc: 'early ideation', icon: <Pencil className="w-4 h-4" /> },
                { 
                  name: 'Miro', 
                  desc: 'IA + task flows', 
                  icon: (
                    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M17.392 0H13.9L17 4.808 10.444 0H6.949l3.102 6.3L3.494 0H0l3.05 8.131L0 24h3.494L10.05 6.985 6.949 24h3.494L17 5.494 13.899 24h3.493L24 3.672 17.392 0z"/>
                    </svg>
                  )
                },
                { 
                  name: 'Figma', 
                  desc: 'wireframes to hi-fi', 
                  icon: (
                    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/>
                    </svg>
                  )
                },
                { 
                  name: 'Google Forms', 
                  desc: 'screening', 
                  icon: (
                    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M14.727 6h6l-6-6v6zm0 .727H14V0H4.91c-.905 0-1.637.732-1.637 1.636v20.728c0 .904.732 1.636 1.636 1.636h14.182c.904 0 1.636-.732 1.636-1.636V6.727h-6zM7.91 17.318a.819.819 0 1 1 .001-1.638.819.819 0 0 1 0 1.638zm0-3.273a.819.819 0 1 1 .001-1.637.819.819 0 0 1 0 1.637zm0-3.272a.819.819 0 1 1 .001-1.638.819.819 0 0 1 0 1.638zm9 6.409h-6.818v-1.364h6.818v1.364zm0-3.273h-6.818v-1.364h6.818v1.364zm0-3.273h-6.818V9.273h6.818v1.363z"/>
                    </svg>
                  )
                },
                { 
                  name: 'Google Meet', 
                  desc: 'conversations', 
                  icon: (
                    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M5.53 2.13 0 7.75h5.53zm.398 0v5.62h7.608v3.65l5.47-4.45c-.014-1.22.031-2.25-.025-3.46-.148-1.09-1.287-1.47-2.236-1.36zM23.1 4.32c-.802.295-1.358.995-2.047 1.49-2.506 2.05-4.982 4.12-7.468 6.19 3.025 2.59 6.04 5.18 9.065 7.76 1.218.671 1.428-.814 1.328-1.64v-13a.828.828 0 0 0-.877-.825zM.038 8.15v7.7h5.53v-7.7zm13.577 8.1H6.008v5.62c3.864-.006 7.737.011 11.58-.009 1.02-.07 1.618-1.12 1.468-2.07v-2.51l-5.47-4.68v3.65zm-13.577 0c.02 1.44-.041 2.88.033 4.31.162.948 1.158 1.43 2.047 1.31h3.464v-5.62z"/>
                    </svg>
                  )
                },
                { name: 'Stark Tool', desc: 'Accessibility', icon: <ShieldCheck className="w-4 h-4" /> },
              ].map((tool) => (
                <div key={tool.name} className="flex items-center gap-3 bg-gray-50 hover:bg-white hover:shadow-md px-4 py-2 rounded-xl transition-all border border-gray-100 group cursor-default">
                  <span className="text-[#2171B5] opacity-70 group-hover:opacity-100 transition-opacity">{tool.icon}</span>
                  <div className="flex flex-col">
                    <span className="text-gray-900 font-bold text-sm leading-tight">{tool.name}</span>
                    <span className="text-gray-500 text-[10px] uppercase tracking-wider font-medium">{tool.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-24 md:py-32 px-4 lg:px-24 xl:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Search className="w-8 h-8" style={{ color: '#2171B5' }} />
              <h2 className="font-bold" style={{ color: '#2171B5' }}>Research</h2>
            </div>
            <div className="h-1 w-20 mb-8" style={{ backgroundColor: '#2171B5' }} />
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg mb-16 max-w-4xl">
              <p>
                My research wasn't formal. I was a <strong>student working alone</strong>, not a UX team with a testing budget.
              </p>
              <p>
                What I had was access to <strong>real people</strong>: friends who've done solo trips, a cousin who travels for work and hates how fragmented planning feels, and a classmate who tried to use Backpacker and gave up after a week. I spoke to <strong>eight people informally</strong> over Google Meet and in person.
              </p>
              <p>
                I also spent time reading through threads on <strong><a href="https://www.reddit.com/r/solotravel/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] hover:underline">r/solotravel</a>, <a href="https://www.reddit.com/r/travel/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] hover:underline">r/travel</a> and <a href="https://www.reddit.com/r/travelpartners/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] hover:underline">r/travelpartners</a></strong> — hundreds of real, unfiltered opinions about what people wish existed. Those threads were <strong>more honest</strong> than any structured survey I could have run.
              </p>
            </div>
          </motion.div>

          {/* Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-20 md:mb-28"
          >
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Methods</h3>
            <div className="grid grid-cols-1 gap-12">
              {/* Google Form Card */}
              <Card className="p-8 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8F4F8' }}>
                      <TrendingUp className="w-6 h-6" style={{ color: '#2171B5' }} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">Google Form Survey</h4>
                      <p className="text-gray-600">20 respondents providing quantitative signals</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-bold mb-8 text-sm uppercase tracking-wider" style={{ color: '#2171B5' }}>Key Statistical Insights</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                      {[
                        { icon: Users, stat: "70%", label: "Companion Preference", desc: "Prefer traveling with others over solo" },
                        { icon: Search, stat: "65%", label: "Social Barriers", desc: "Struggle to meet safe, like-minded buddies" },
                        { icon: Shield, stat: "85%", label: "Safety Priority", desc: "Security is the top concern for most" },
                        { icon: DollarSign, stat: "68%", label: "Budget Syncing", desc: "Financial compatibility is non-negotiable" }
                      ].map((item) => (
                        <div key={item.label} className="relative">
                          <div className="flex justify-between items-end mb-3">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-lg bg-blue-50 text-[#2171B5]">
                                <item.icon className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="font-bold text-gray-900 text-sm md:text-base">{item.label}</div>
                                <div className="text-xs text-gray-500">{item.desc}</div>
                              </div>
                            </div>
                            <div className="text-lg font-bold" style={{ color: '#2171B5' }}>{item.stat}</div>
                          </div>
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: item.stat }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: '#2171B5' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-bold mb-4 text-sm uppercase tracking-wider" style={{ color: '#2171B5' }}>Most Requested Features</h5>
                    <div className="flex flex-wrap gap-2">
                      {['Verified profiles', 'Matched interests', 'Group chat & trip planner', 'Cost-splitting'].map((feature) => (
                        <Badge key={feature} className="bg-[#2171B5] hover:bg-[#2171B5]/90 px-4 py-2">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* 1:1 Interviews Card */}
              <Card className="p-8 hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8F4F8' }}>
                      <MessageCircle className="w-6 h-6" style={{ color: '#2171B5' }} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">1:1 Interviews</h4>
                      <p className="text-gray-600">Friends, family and colleagues</p>
                    </div>
                  </div>
                  
                  <InterviewQuotes />
                  
                  <div className="bg-gray-50 overflow-hidden">
                    <img 
                      src={userInterviewsImage} 
                      alt="User Interviews Synthesis" 
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </Card>

              {/* Reddit Card */}
              <Card className="p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E8F4F8' }}>
                    <Search className="w-6 h-6" style={{ color: '#2171B5' }} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Reddit threads</h4>
                    <p className="text-gray-600 flex flex-wrap gap-1">
                      Deep-dive into 
                      <a href="https://www.reddit.com/r/solotravel/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] font-semibold hover:underline">r/solotravel</a>, 
                      <a href="https://www.reddit.com/r/travel/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] font-semibold hover:underline">r/travel</a>, 
                      <a href="https://www.reddit.com/r/travelpartners/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] font-semibold hover:underline">r/travelpartners</a>, and 
                      <a href="https://www.reddit.com/r/digitalnomad/" target="_blank" rel="noopener noreferrer" className="text-[#2171B5] font-semibold hover:underline">r/digitalnomad</a> 
                      for unfiltered opinions.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Competitive Audit Card */}
              <Card className="p-8 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E8F4F8' }}>
                    <Target className="w-6 h-6" style={{ color: '#2171B5' }} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Competitive Audit</h4>
                    <p className="text-gray-600">Analysis of Tripadvisor, Explurger, and Couchsurfing to identify gaps.</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Synthesise Section */}
      <section id="synthesise" className="py-24 md:py-32 px-4 lg:px-24 xl:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8" style={{ color: '#2171B5' }} />
              <h2 className="font-bold" style={{ color: '#2171B5' }}>Synthesise</h2>
            </div>
            <div className="h-1 w-20 mb-16 md:mb-24" style={{ backgroundColor: '#2171B5' }} />
          </motion.div>

          {/* User Personas */}
          <div className="mb-24 md:mb-32">
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>User Personas</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <PersonaCard
                name="Aisha"
                age={23}
                title="Gap-year Explorer (Primary)"
                bio="Recent graduate, budget-conscious, loves hiking & street food."
                goals="Find safe travel companions, join affordable structured trips."
                frustrations="Trust issues, last-minute cancellations, time-consuming planning."
                quote="I want to travel but not worry if my buddy flakes."
                imageUrl={aishaImage}
                tools={[
                  { name: 'WhatsApp', icon: <MessageCircle className="w-4 h-4" /> },
                  { 
                    name: 'Airbnb', 
                    icon: (
                      <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M12.001 18.275c-1.353-1.697-2.148-3.184-2.413-4.457-.263-1.027-.16-1.848.291-2.465.477-.71 1.188-1.056 2.121-1.056s1.643.345 2.12 1.063c.446.61.558 1.432.286 2.465-.291 1.298-1.085 2.785-2.412 4.458zm9.601 1.14c-.185 1.246-1.034 2.28-2.2 2.783-2.253.98-4.483-.583-6.392-2.704 3.157-3.951 3.74-7.028 2.385-9.018-.795-1.14-1.933-1.695-3.394-1.695-2.944 0-4.563 2.49-3.927 5.382.37 1.565 1.352 3.343 2.917 5.332-.98 1.085-1.91 1.856-2.732 2.333-.636.344-1.245.558-1.828.609-2.679.399-4.778-2.2-3.825-4.88.132-.345.395-.98.845-1.961l.025-.053c1.464-3.178 3.242-6.79 5.285-10.795l.053-.132.58-1.116c.45-.822.635-1.19 1.351-1.643.346-.21.77-.315 1.246-.315.954 0 1.698.558 2.016 1.007.158.239.345.557.582.953l.558 1.089.08.159c2.041 4.004 3.821 7.608 5.279 10.794l.026.025.533 1.22.318.764c.243.613.294 1.222.213 1.858zm1.22-2.39c-.186-.583-.505-1.271-.9-2.094v-.03c-1.889-4.006-3.642-7.608-5.307-10.844l-.111-.163C15.317 1.461 14.468 0 12.001 0c-2.44 0-3.476 1.695-4.535 3.898l-.081.16c-1.669 3.236-3.421 6.843-5.303 10.847v.053l-.559 1.22c-.21.504-.317.768-.345.847C-.172 20.74 2.611 24 5.98 24c.027 0 .132 0 .265-.027h.372c1.75-.213 3.554-1.325 5.384-3.317 1.829 1.989 3.635 3.104 5.382 3.317h.372c.133.027.239.027.265.027 3.37.003 6.152-3.261 4.802-6.975z"/>
                      </svg>
                    )
                  },
                ]}
                delay={0}
              />
              <PersonaCard
                name="Rohit"
                age={29}
                title="Digital Nomad"
                bio="Remote worker, mid-budget, loves networking and unique experiences."
                goals="Find long-term companions, plan flexible schedules."
                frustrations="Budget mismatches, unclear plans."
                quote="I need travel buddies who understand the remote work lifestyle."
                imageUrl={rohitImage}
                tools={[
                  { name: 'Instagram', icon: <Instagram className="w-4 h-4" /> },
                  { name: 'WhatsApp', icon: <MessageCircle className="w-4 h-4" /> },
                  { 
                    name: 'Reddit', 
                    icon: (
                      <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M24 11.5c0-1.65-1.35-3-3-3-.96 0-1.86.48-2.42 1.24-1.64-1-3.75-1.64-6.07-1.72.08-1.1.4-3.05 1.52-3.7.05-.03.1-.07.13-.13L15.5 3.5c.2-.22.19-.55-.02-.75-.22-.2-.55-.19-.75.02L13.8 3.9c-.3.3-.4.7-.3 1.1-.1 1.4-.4 3.3-.6 4.6-2.32.08-4.43.72-6.07 1.72-.56-.76-1.46-1.24-2.42-1.24-1.65 0-3 1.35-3 3 0 1.31.84 2.41 2.01 2.82-.01.23-.01.47-.01.7 0 3.71 4.77 6.73 10.65 6.73s10.65-3.02 10.65-6.73c0-.23 0-.47-.01-.7 1.17-.41 2.01-1.51 2.01-2.82zM7.02 11.2c.66 0 1.2.54 1.2 1.2s-.54 1.2-1.2 1.2-1.2-.54-1.2-1.2.54-1.2 1.2-1.2zm9.6 7.33c-1.32 1.32-5.12 1.32-6.44 0-.14-.14-.14-.38 0-.52.14-.14.38-.14.52 0 1.03 1.03 4.38 1.03 5.4 0 .14-.14.38-.14.52 0 .14.14.14.38 0 .52zm.36-4.93c-.66 0-1.2-.54-1.2-1.2s.54-1.2 1.2-1.2 1.2.54 1.2 1.2-.54 1.2-1.2 1.2z"/>
                      </svg>
                    )
                  },
                ]}
                delay={0.1}
              />
            </div>
          </div>


          {/* Priority Matrix */}
          <div className="mb-24 md:mb-32">
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Priority Matrix</h3>
            <PriorityMatrix />
          </div>

          <div className="space-y-16 mt-32">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h3 className="mb-4 font-bold" style={{ color: '#2171B5' }}>How Might We…</h3>
              <p className="text-gray-500">Synthesising our research into actionable design challenges</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {[
                {
                  question: 'How might we match travellers based on compatibility, not just destination?',
                  insight: 'Users prefer partners who align with their own preferences',
                  details: 'Budget, travel style, timeline, and interests and / or personality'
                },
                {
                  question: 'How might we reduce the effort of discovering the right travel partner?',
                  insight: 'Travelers dislike long searching and uncertainty.',
                  details: 'They want quick matches, clarity, and a smooth, guided discovery experience.'
                },
                {
                  question: 'How might we make finding a travel partner feel safe and trustworthy?',
                  insight: 'Travelers fear connecting with strangers.',
                  details: 'They want verified profiles, clear identity proof, and a protected space before interacting with someone new.'
                },
                {
                  question: 'How might we design an all-in-one travel experience that replaces social, chat, and planning apps?',
                  insight: 'Brings discovery, matching, chat, and trip planning into one seamless flow, so users never need multiple apps.',
                },
                {
                  question: 'How might we design a travel experience that feels premium, calm, and reliable for travelers?',
                  insight: 'The key is to keep UI calm using colors which give out calmer and trustworthy vibe.',
                  details: 'Add more whitespace to make UI look calm and less cluttered.'
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`bg-white p-10 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-all duration-500 ${index === 4 ? 'md:col-span-2 max-w-3xl mx-auto w-full' : ''}`}
                >
                  <div className="flex flex-col h-full">
                    <div className="mb-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#2171B5] text-xs font-bold uppercase tracking-wider mb-4">
                        HMW {index + 1}
                      </span>
                      <h4 className="font-bold leading-tight" style={{ color: '#2171B5' }}>
                        {item.question}
                      </h4>
                    </div>
                    
                    <div className="mt-auto pt-6 border-t border-gray-50">
                      <p className="text-gray-900 font-semibold mb-2">
                        {item.insight}
                      </p>
                      {item.details && (
                        <p className="text-gray-500 leading-relaxed italic">
                          {item.details}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ideate Section */}
      <section id="ideate" className="py-24 md:py-32 px-4 lg:px-24 xl:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-8 h-8" style={{ color: '#2171B5' }} />
              <h2 className="font-bold" style={{ color: '#2171B5' }}>Ideate</h2>
            </div>
            <div className="h-1 w-20 mb-16 md:mb-24" style={{ backgroundColor: '#2171B5' }} />
          </motion.div>

          {/* Information Architecture */}
          <div className="mb-24 md:mb-32">
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Information Architecture</h3>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-blue-50 p-8 rounded-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Onboarding', items: ['Profile Setup', 'Preferences'] },
                  { title: 'Home', items: ['Highlights', 'Quick Actions'] },
                  { title: 'Friends', items: ['Search + Chips', 'Matches carousel'] },
                  { title: 'Trips', items: ['Top Destinations', 'My Trips', 'Public Trips', 'Trip Dashboard'] },
                  { title: 'Chats', items: ['Direct messaging', 'Group messaging'] },
                  { title: 'Profile', items: ['Edit', 'Verification', 'Settings'] },
                  { title: 'Community', items: ['Forum', 'Tips', 'Stories'] },
                ].map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white p-4 rounded-lg shadow-sm"
                  >
                    <h4 className="mb-3 font-bold" style={{ color: '#2171B5' }}>{section.title}</h4>
                    <ul className="space-y-2">
                      {section.items.map((item, i) => (
                        <li key={i} className="text-gray-600 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#2171B5' }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Wireframes */}
          <div className="space-y-20 md:space-y-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="mb-6 font-bold" style={{ color: '#2171B5' }}>Wireframes</h3>
              <div className="bg-gray-100 rounded-xl overflow-hidden">
                 <ImageWithFallback
                   src={wireframesImage}
                   alt="Low-Fidelity Wireframes"
                   className="w-full h-full object-cover"
                   loading="lazy"
                 />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Prototype Section */}
      <section id="prototype" className="py-24 md:py-32 px-4 lg:px-24 xl:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-8 h-8" style={{ color: '#2171B5' }} />
              <h2 className="font-bold" style={{ color: '#2171B5' }}>Prototype</h2>
            </div>
            <div className="h-1 w-20 mb-16 md:mb-24" style={{ backgroundColor: '#2171B5' }} />
          </motion.div>

          {/* Hi-Fi Screens */}
          <div className="mb-24 md:mb-32">
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Hi-Fi Screens</h3>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-12"
            >
              <div className="max-w-4xl mx-auto">
                <iframe
                  style={{ border: '1px solid rgba(0, 0, 0, 0.1)' }}
                  width="100%"
                  height="450"
                  src="https://embed.figma.com/design/pCFtcnKJj6vs0HBXjYl5u5/Tripsy?node-id=61824-7528&embed-host=share"
                  allowFullScreen
                  className="rounded-xl shadow-xl"
                />
              </div>
            </motion.div>
          </div>

          {/* Key Design Decisions */}
          <div>
            <h3 className="mb-8 font-bold" style={{ color: '#2171B5' }}>Key Design Decisions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Palette,
                  title: 'Blue as the Primary Color',
                  description: 'Blue was chosen to communicate trust, calmness, and reliability — essential values for an app where strangers decide to travel together.'
                },
                {
                  icon: Layout,
                  title: 'Clean and Minimal UI',
                  description: 'A spacious layout, soft shadows, and simple typography help users scan profiles quickly and reduce cognitive load.'
                },
                {
                  icon: Users,
                  title: 'Card-Based Travel Profiles',
                  description: 'Information like destination, budget, and compatibility score is grouped into cards to support fast comparison.'
                },
                {
                  icon: Zap,
                  title: 'Simple Onboarding Flow',
                  description: 'Onboarding includes basic preferences and travel style — keeping steps minimal to reduce friction.'
                },
                {
                  icon: Smartphone,
                  title: 'Intuitive 4-Tab Navigation',
                  description: 'Home, Matches, Trips, and Profile create a predictable flow that supports discovery and planning.'
                },
                {
                  icon: ShieldCheck,
                  title: 'Safety First Design',
                  description: 'Verified profiles and identity proof are front and center to build immediate trust between strangers.'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-50 hover:shadow-md transition-all h-full flex flex-col group"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-blue-50 group-hover:bg-[#2171B5] transition-colors duration-500">
                    <item.icon className="w-7 h-7 text-[#2171B5] group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h4 className="mb-4 font-bold" style={{ color: '#2171B5' }}>{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Validate Section */}
      <section id="validate" className="py-24 md:py-32 px-4 lg:px-24 xl:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-8 h-8" style={{ color: '#2171B5' }} />
              <h2 className="font-bold" style={{ color: '#2171B5' }}>Validate</h2>
            </div>
            <div className="h-1 w-20 mb-16 md:mb-24" style={{ backgroundColor: '#2171B5' }} />
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-20 md:mb-28"
          >
            <p className="text-gray-700 leading-relaxed text-lg">
              Since Tripsy is a conceptual student project, formal usability testing with live users was not conducted. Instead, the design was validated through heuristic evaluation, iterative feedback, and self-review against established UX principles.
            </p>
          </motion.div>

          {/* Heuristic Evaluation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-20 md:mb-28"
          >
            <h3 className="mb-6 font-bold" style={{ color: '#2171B5' }}>Heuristic Evaluation</h3>
            <p className="text-gray-700 mb-4">
              The interface was reviewed using key usability principles, including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Visibility of system status',
                'Consistency and standards',
                'User control and freedom',
                'Recognition rather than recall',
                'Error prevention',
              ].map((principle, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
                  <span className="text-[#2171B5] mt-1">•</span>
                  <span className="text-gray-700">{principle}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 mt-4">
              This helped identify areas where the experience could be simplified and made more intuitive.
            </p>
          </motion.div>

          {/* Peer Feedback */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-20 md:mb-28 p-8 bg-blue-50 rounded-xl"
          >
            <h3 className="mb-4 font-bold" style={{ color: '#2171B5' }}>Peer Feedback</h3>
            <p className="text-gray-700 mb-4">
              Design concepts were shared with fellow designers and mentors to gather fresh perspectives. Their feedback highlighted opportunities to improve navigation clarity, strengthen information hierarchy, and refine interaction patterns.
            </p>
          </motion.div>

          {/* Iterative Refinements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-20 md:mb-28"
          >
            <h3 className="mb-6 font-bold" style={{ color: '#2171B5' }}>Iterative Refinements</h3>
            <p className="text-gray-700 mb-4">
              Two versions were created in Figma (v1 and v2) to explore different design approaches. Key iterations included:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Added a chatbot and share location feature',
                'Added a verification badge to show verified users',
                'Segregated stories and trips to reduce cognitive load',
                'Added chips showing countries visited',
                'Added a Plan with AI feature and sharing options',
                'Added a section to show statistical insights and important reminders or notifications on home page',
                'Broke down onboarding into steps',
              ].map((improvement, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
                  <span className="text-[#2171B5] mt-1">•</span>
                  <span className="text-gray-700">{improvement}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Accessibility Review */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-20 md:mb-28"
          >
            <h3 className="mb-6 font-bold" style={{ color: '#2171B5' }}>Accessibility Review</h3>
            <p className="text-gray-700 mb-8">
              Basic accessibility principles were considered throughout the design process, including:
            </p>
            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  title: 'Adequate touch target sizing',
                  description: (
                    <div className="space-y-4">
                      <p>Interactive elements are sized for comfortable tapping, preventing accidental clicks and improving usability.</p>
                      <div className="p-4 rounded-xl bg-gradient-to-r from-[#2171B5] to-[#1A5A91] text-white shadow-md flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-bold text-blue-100 uppercase tracking-wider mb-1">Material Design Standard (AAA)</div>
                          <div className="text-xl font-black">48 × 48 dp</div>
                        </div>
                      </div>
                    </div>
                  ),
                  image: touchTargetsImage
                },
                {
                  title: 'Sufficient color contrast',
                  description: (
                    <div className="space-y-4">
                      <p>Meeting WCAG guidelines for text and background colors to ensure readability for all users.</p>
                      <div className="flex gap-3">
                        <div className="flex-1 p-3 rounded-lg bg-gray-50 border border-gray-100 text-center">
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">UI Components</div>
                          <div className="font-bold text-gray-700">AA Followed</div>
                        </div>
                        <div className="flex-1 p-3 rounded-lg bg-blue-50 border border-blue-100 text-center">
                          <div className="text-[10px] font-bold text-[#2171B5] uppercase tracking-wider mb-1">Body Text</div>
                          <div className="font-bold text-[#2171B5]">AAA Achieved</div>
                        </div>
                      </div>
                    </div>
                  ),
                  image: colorContrastImage
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4" style={{ color: '#2171B5' }} />
                    </div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                  </div>
                  <div className="text-gray-600 text-sm mb-6 flex-grow">{item.description}</div>
                  
                  {item.image && (
                    <motion.div 
                      className="mt-auto rounded-lg overflow-hidden bg-gray-50 border border-gray-100"
                      initial={{ opacity: 0.9 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Future Testing Opportunities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-20 md:mb-28"
          >
            <h3 className="mb-4 font-bold" style={{ color: '#2171B5' }}>Future Testing Opportunities</h3>
            <p className="text-gray-700">
              With additional time and resources, the next step would involve moderated usability testing with frequent travelers to validate assumptions, uncover friction points, and further optimize the experience.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
