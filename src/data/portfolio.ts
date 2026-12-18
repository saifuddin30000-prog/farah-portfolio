export const portfolioData = {
  name: "Farah Batool",
  firstName: "Farah",
  lastName: "Batool",
  title: "AI & Full-Stack Developer",
  description: "I build intelligent solutions by combining Artificial Intelligence with modern web technologies.",
  
  // YAHAN APNI ASLI DETAILS DALEIN
  email: "saifuddin30000@gmail.com", // Apna email address dalein
  github: "https://github.com/saifuddin30000-prog", // Yahan -prog add karein
  linkedin: "https://www.linkedin.com/in/farah-batool-saifuddin-a1533a330",// Apni browser history se asli link copy karein
  whatsapp: "031833997059", // Apna WhatsApp number dalein (Country code ke sath, bina + ke. Jaise 923001234567)

  skills: [
    {
      slug: "python",
      title: "Python Development",
      desc: "Building scalable backends, automation scripts, and AI models.",
      color: "#3776AB",
      details: "I have 3+ years of experience in Python. I specialize in writing clean, PEP-8 compliant code. My core focus is on Machine Learning algorithms, data manipulation using Pandas, and backend development with FastAPI and Django."
    },
    {
      slug: "react",
      title: "React & Next.js",
      desc: "Creating modern, responsive, and interactive user interfaces.",
      color: "#61DAFB",
      details: "I build highly performant web applications using React and Next.js. I am proficient in state management, hooks, server-side rendering (SSR), and styling with Tailwind CSS."
    },
    {
      slug: "ai-ml",
      title: "AI & Machine Learning",
      desc: "Training models and implementing Computer Vision solutions.",
      color: "#FF6F00",
      details: "I have hands-on experience with TensorFlow and PyTorch. I've built real-world projects including Smart Surveillance Systems using YOLO and NLP models for text classification."
    },
    {
      slug: "laravel",
      title: "Laravel & PHP",
      desc: "Robust backend systems and RESTful APIs.",
      color: "#FF2D20",
      details: "Experienced in building full-stack applications with Laravel, managing MySQL databases, creating authentication systems, and developing secure APIs."
    }
  ],

  projects: [
    {
      title: "Smart Surveillance System",
      category: "AI / Computer Vision",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800&auto=format&fit=crop",
      description: "Real-time detection of suspicious activities using YOLOv8 and OpenCV. Built to enhance security in public spaces with 95% accuracy.",
      tech: ["Python", "YOLO", "OpenCV", "Flask"]
    },
    {
      title: "University LMS Portal",
      category: "Full-Stack Web App",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
      description: "A comprehensive Learning Management System with separate dashboards for students and teachers, featuring assignment tracking and grading.",
      tech: ["React", "Laravel", "MySQL", "Tailwind"]
    },
    {
      title: "Urdu Sentiment Analysis",
      category: "NLP Model",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
      description: "A transformer-based NLP pipeline for low-resource Urdu text classification, serving 10K+ requests daily with 94% accuracy.",
      tech: ["Python", "PyTorch", "HuggingFace", "FastAPI"]
    },
    {
      title: "Personal Portfolio",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
      description: "The very website you are looking at! Built with a focus on modern UI, glassmorphism, AI integration, and smooth user experience.",
      tech: ["Next.js", "Tailwind CSS", "TypeScript", "AI SDK"]
    }
  ]
};