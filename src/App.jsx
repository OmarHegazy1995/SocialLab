import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function UltimateSocialAgency() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSolution, setActiveSolution] = useState(0);
  
  const { scrollYProgress } = useScroll();

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      
      const sections = ["home", "solutions", "platform", "work", "results", "clients", "insights", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // AI Solutions Data
  const aiSolutions = [
    {
      id: 1,
      title: "AI Social Strategy",
      description: "Intelligent algorithms that optimize your social media strategy in real-time based on performance data and market trends.",
      icon: "🧠",
      color: "#FF6B6B",
      features: ["Predictive Analytics", "Automated Optimization", "Competitive Intelligence", "Trend Forecasting"],
      results: ["245% engagement boost", "89% faster strategy optimization", "3x ROI improvement"]
    },
    {
      id: 2,
      title: "Content Intelligence",
      description: "AI-driven content creation and optimization that predicts performance and maximizes engagement across platforms.",
      icon: "🎨",
      color: "#4ECDC4",
      features: ["Content Scoring", "Performance Prediction", "Automated Optimization", "Visual Recognition"],
      results: ["156% content performance", "85% time saved", "2.8x more viral content"]
    },
    {
      id: 3,
      title: "Influencer AI",
      description: "Smart influencer discovery and campaign management powered by machine learning and performance data.",
      icon: "⭐",
      color: "#45B7D1",
      features: ["Creator Discovery", "Campaign Prediction", "ROI Optimization", "Fraud Detection"],
      results: ["312% campaign performance", "67% cost reduction", "4.2x engagement rate"]
    },
    {
      id: 4,
      title: "Social Commerce",
      description: "Seamless integration between social media and e-commerce with AI-powered product recommendations.",
      icon: "🛒",
      color: "#FFA07A",
      features: ["Shoppable Posts", "Conversion Prediction", "Inventory Sync", "Personalized Recommendations"],
      results: ["189% sales increase", "45% higher conversion", "3.1x average order value"]
    }
  ];

  const platformFeatures = [
    {
      title: "Unified Social Dashboard",
      description: "Manage all your social networks from one powerful, AI-enhanced interface",
      icon: "📊",
      stat: "85% faster workflow"
    },
    {
      title: "Smart Publishing Calendar",
      description: "AI-optimized scheduling for maximum reach and engagement across time zones",
      icon: "📅",
      stat: "3x more engagement"
    },
    {
      title: "Advanced Analytics Suite",
      description: "Deep insights into performance with predictive analytics and recommendations",
      icon: "📈",
      stat: "200+ metrics tracked"
    },
    {
      title: "Team Collaboration Hub",
      description: "Work seamlessly with your entire marketing team in real-time",
      icon: "👥",
      stat: "50% time saved"
    }
  ];

  const featuredWork = [
    {
      title: "Global Brand Transformation",
      client: "Nike",
      category: "AI Social Strategy",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&crop=center",
      challenge: "Revitalize brand presence among Gen Z through AI-powered social strategy",
      solution: "Implemented predictive analytics and automated content optimization",
      results: ["+300% engagement", "+2M new followers", "15% sales increase", "245% ROI"],
      color: "#FF6B6B"
    },
    {
      title: "Product Launch Campaign",
      client: "Apple",
      category: "Influencer AI",
      image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&h=600&fit=crop&crop=center",
      challenge: "Maximize impact of new product launch through intelligent influencer partnerships",
      solution: "AI-driven creator discovery and campaign performance prediction",
      results: ["5M+ impressions", "50K+ signups", "200+ creator network", "312% over target"],
      color: "#4ECDC4"
    },
    {
      title: "Social Commerce Integration",
      client: "Sephora",
      category: "Social Commerce AI",
      image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=800&h=600&fit=crop&crop=center",
      challenge: "Bridge social media engagement with e-commerce conversions",
      solution: "AI-powered shoppable content and personalized recommendations",
      results: ["189% sales increase", "45% higher conversion", "3.1x average order value"],
      color: "#45B7D1"
    }
  ];

  const results = [
    { metric: "245%", label: "Average Engagement Increase", icon: "🚀" },
    { metric: "3.2M", label: "Content Pieces Optimized", icon: "📊" },
    { metric: "89%", label: "Client Retention Rate", icon: "💫" },
    { metric: "156%", label: "Average ROI", icon: "💰" },
    { metric: "50%", label: "Time Saved", icon: "⏱️" },
    { metric: "500+", label: "Global Brands", icon: "🌍" }
  ];

  const clients = [
    {
      name: "Nike",
      industry: "Sportswear",
      testimonial: "SocialLab's AI platform transformed our social strategy, delivering unprecedented engagement growth and measurable business results.",
      results: "312% engagement growth in 6 months"
    },
    {
      name: "Apple",
      industry: "Technology",
      testimonial: "The AI-powered influencer platform helped us achieve our most successful product launch ever with exceptional ROI.",
      results: "5M+ impressions, 50K+ signups"
    },
    {
      name: "Sephora",
      industry: "Beauty",
      testimonial: "Social commerce integration drove significant sales growth while enhancing customer experience across all platforms.",
      results: "189% sales increase from social"
    },
    {
      name: "Netflix",
      industry: "Entertainment",
      testimonial: "Content intelligence AI helped us optimize our social content strategy across global markets with outstanding performance.",
      results: "245% content performance improvement"
    }
  ];

  const insights = [
    {
      title: "The Future of AI in Social Media Marketing",
      excerpt: "How artificial intelligence is revolutionizing social media strategies and what it means for brands in 2024.",
      category: "AI Trends",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "Building Authentic Communities with AI",
      excerpt: "Strategies for leveraging AI to create genuine connections while maintaining authentic brand voice.",
      category: "Community",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop&crop=center"
    },
    {
      title: "Social Commerce 2024: The AI Revolution",
      excerpt: "How AI is transforming social commerce and creating new opportunities for brands to drive sales.",
      category: "Commerce",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop&crop=center"
    }
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900 text-white overflow-x-hidden">
      {/* Enhanced Navigation */}
      <motion.nav 
        className={`fixed w-full z-50 backdrop-blur-md transition-all duration-500 ${
          isScrolled ? 'bg-black/80 border-b border-gray-800/50' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            Social<span className="text-white">Lab</span>
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {["Solutions", "Platform", "Work", "Results", "Clients", "Insights", "Contact"].map((item) => (
              <motion.button
                key={item}
                onClick={() => {
                  const element = document.getElementById(item.toLowerCase());
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`font-medium transition-all duration-300 relative ${
                  activeSection === item.toLowerCase() 
                    ? 'text-blue-400' 
                    : 'text-gray-400 hover:text-white'
                }`}
                whileHover={{ y: -2 }}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <motion.div 
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400"
                    layoutId="activeSection"
                  />
                )}
              </motion.button>
            ))}
          </div>
          
          <motion.button 
            className="md:hidden"
            onClick={toggleMenu}
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-6 flex flex-col space-y-1">
              <motion.span 
                className="h-0.5 w-full bg-white transition-transform"
                animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6 : 0 }}
              />
              <motion.span 
                className="h-0.5 w-full bg-white transition-opacity"
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
              />
              <motion.span 
                className="h-0.5 w-full bg-white transition-transform"
                animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6 : 0 }}
              />
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden absolute w-full bg-black/95 backdrop-blur-lg border-b border-gray-800"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
                {["Solutions", "Platform", "Work", "Results", "Clients", "Insights", "Contact"].map((item) => (
                  <motion.button
                    key={item}
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase());
                      element?.scrollIntoView({ behavior: 'smooth' });
                      setIsMenuOpen(false);
                    }}
                    className={`font-medium py-3 transition-all duration-300 text-left ${
                      activeSection === item.toLowerCase() 
                        ? 'text-blue-400 border-l-4 border-blue-400 pl-4' 
                        : 'text-gray-400'
                    }`}
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h1 
              className="text-6xl md:text-9xl font-bold mb-6 tracking-tighter"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                AI-Powered
              </span>
              <br />
              <span className="text-white">Social Excellence</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Transform your social media presence with our AI-driven platform that delivers 
              <span className="text-blue-400 font-semibold"> measurable business results</span>. 
              Everything you need to scale your social success, powered by artificial intelligence.
            </motion.p>

            {/* Trust Metrics */}
            <motion.div 
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              {results.slice(0, 4).map((result, index) => (
                <motion.div
                  key={index}
                  className="text-center backdrop-blur-sm bg-white/5 rounded-2xl p-6 border border-white/10"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-white mb-2">{result.metric}</div>
                  <div className="text-gray-400 text-sm">{result.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <motion.button
              onClick={() => {
                const element = document.getElementById("solutions");
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-white p-2"
              whileHover={{ scale: 1.1 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* AI Solutions Section */}
      <section id="solutions" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                AI-Powered
              </span>
              <br />
              Solutions
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Harness the power of artificial intelligence to transform your social media strategy 
              and drive unprecedented business growth.
            </p>
          </motion.div>

          {/* Interactive Solutions Showcase */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Solution Selector */}
            <div className="space-y-6">
              {aiSolutions.map((solution, index) => (
                <motion.div
                  key={solution.id}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 ${
                    activeSolution === index 
                      ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-blue-500/50' 
                      : 'bg-gray-800/50 border border-gray-700/50 hover:border-blue-500/30'
                  }`}
                  onClick={() => setActiveSolution(index)}
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">
                      {solution.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{solution.title}</h3>
                      <p className="text-gray-400">{solution.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Solution Details */}
            <motion.div 
              className="sticky top-24"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolution}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="text-4xl">{aiSolutions[activeSolution].icon}</div>
                    <h3 className="text-3xl font-bold">{aiSolutions[activeSolution].title}</h3>
                  </div>
                  
                  <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                    {aiSolutions[activeSolution].description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold mb-4 text-blue-400">Key Features</h4>
                      <ul className="space-y-3">
                        {aiSolutions[activeSolution].features.map((feature, i) => (
                          <li key={i} className="flex items-center text-gray-300">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold mb-4 text-green-400">Proven Results</h4>
                      <ul className="space-y-3">
                        {aiSolutions[activeSolution].results.map((result, i) => (
                          <li key={i} className="flex items-center text-gray-300">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section id="platform" className="py-32 bg-gradient-to-r from-gray-900/50 to-black/50 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">One Platform,<br />Infinite Possibilities</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to manage your social media ecosystem in one unified, AI-powered platform.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {platformFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <div className="flex items-start space-x-6">
                    <div className="text-4xl">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 mb-4 leading-relaxed">{feature.description}</p>
                      <div className="text-blue-400 font-semibold text-lg">{feature.stat}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Platform Demo */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
                <div className="bg-black rounded-lg p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="text-white font-semibold text-lg">AI Social Dashboard</div>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-blue-400 text-sm font-semibold mb-2">Engagement Score</div>
                      <div className="text-white text-2xl font-bold">245%</div>
                      <div className="text-green-400 text-xs mt-1">↑ 45% this month</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-green-400 text-sm font-semibold mb-2">ROI</div>
                      <div className="text-white text-2xl font-bold">156%</div>
                      <div className="text-green-400 text-xs mt-1">↑ 32% this month</div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-gray-400 text-sm">AI Performance Prediction</div>
                      <div className="text-green-400 text-sm font-semibold">Optimal</div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full w-4/5"></div>
                    </div>
                  </div>

                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-gray-400 text-sm mb-2">Recommended Actions</div>
                    <div className="space-y-2">
                      <div className="flex items-center text-green-400 text-sm">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        Increase posting frequency by 25%
                      </div>
                      <div className="flex items-center text-blue-400 text-sm">
                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                        Optimize content for evening engagement
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Work Section */}
      <section id="work" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">Featured Work</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Real results for global brands powered by our AI-driven social solutions.
            </p>
          </motion.div>

          <div className="space-y-32">
            {featuredWork.map((project, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className={`relative overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <motion.div
                      className="aspect-video bg-gray-800 rounded-2xl relative overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.5 }}
                    >
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-all duration-300" />
                    </motion.div>
                  </div>
                  
                  <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                    <div className="text-sm text-blue-400 mb-4 block font-semibold">
                      {project.category}
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold mb-6">
                      {project.title}
                    </h3>
                    <p className="text-xl text-gray-300 mb-6">
                      For {project.client}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-lg font-semibold mb-3 text-gray-400">The Challenge</h4>
                      <p className="text-gray-300 mb-6">{project.challenge}</p>
                      
                      <h4 className="text-lg font-semibold mb-3 text-gray-400">Our Solution</h4>
                      <p className="text-gray-300">{project.solution}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {project.results.map((result, i) => (
                        <div key={i} className="flex items-center text-gray-300">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                          {result}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Results Section */}
      <section id="results" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">Proven Results</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Measurable outcomes that demonstrate the power of AI-driven social media strategies.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((result, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl border border-gray-700/50 group-hover:border-blue-500/50 transition-all duration-500 h-full">
                  <div className="text-4xl mb-4">{result.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
                    {result.metric}
                  </div>
                  <div className="text-gray-400 text-lg">{result.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Clients Section */}
      <section id="clients" className="py-32 bg-gradient-to-r from-gray-900/50 to-black/50 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">Trusted by Industry Leaders</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Join thousands of forward-thinking brands that trust our AI-powered solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-32 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{client.name}</span>
                  </div>
                  <span className="text-blue-400 text-sm font-semibold">{client.industry}</span>
                </div>
                
                <blockquote className="text-gray-300 text-lg mb-6 leading-relaxed">
                  "{client.testimonial}"
                </blockquote>
                
                <div className="flex items-center justify-between">
                  <div className="text-green-400 font-semibold">{client.results}</div>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Client Logos Grid */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-300 mb-4">Our Partners</h3>
              <p className="text-gray-400">Trusted by the world's most innovative companies</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
              {[
                { name: "Google", bg: "from-red-500 to-yellow-500" },
                { name: "Amazon", bg: "from-orange-400 to-yellow-500" },
                { name: "Microsoft", bg: "from-blue-500 to-green-500" },
                { name: "Meta", bg: "from-blue-600 to-purple-600" },
                { name: "Tesla", bg: "from-red-500 to-red-700" },
                { name: "Spotify", bg: "from-green-500 to-green-700" }
              ].map((company, index) => (
                <motion.div
                  key={company.name}
                  className="flex items-center justify-center p-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className={`w-24 h-16 bg-gradient-to-r ${company.bg} rounded-lg flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-sm text-center">{company.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Insights Section */}
      <section id="insights" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">AI Insights</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Latest trends, strategies, and perspectives on AI in social media marketing.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <motion.article
                key={index}
                className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="aspect-video bg-gray-700 relative overflow-hidden">
                  <img 
                    src={insight.image} 
                    alt={insight.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span className="text-blue-400 font-semibold">{insight.category}</span>
                    <span>{insight.readTime}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                    {insight.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {insight.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section id="contact" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Ready to Transform Your
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Social Strategy?
              </span>
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Join thousands of brands already scaling their social media success with our 
              AI-powered platform.
            </motion.p>

            <motion.div 
              className="text-gray-400 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p>Contact us to learn how our AI solutions can transform your social media presence</p>
              <p className="mt-2">Get started with our enterprise-grade platform today</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-16 border-t border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <motion.div 
              className="mb-8 md:mb-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
                SocialLab
              </div>
              <p className="text-gray-400 max-w-md">
                AI-powered social media solutions that drive real business results for forward-thinking brands.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="border-t border-gray-800/50 pt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} SocialLab. All rights reserved.
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}