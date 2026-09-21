// Portfolio Configuration File
// Customize all the data below to personalize your portfolio

const appConfig = {
  // Development flag for handling chrome-untrusted paths in Gemini Canvas
  isLocalDevelopment: true,

  // Personal Information
  personal: {
    name: "Sumon Paul",
    title: "DevOps Engineer",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    location: "Your City, Country",
    profileImage: {
      localSrc: "/assets/images/sumon-profile.png",
      onlineSrc: "https://via.placeholder.com/300x300/4f46e5/ffffff?text=Sumon+Photo"
    },
    cvPath: "assets/cv/your_cv.pdf"
  },

  // Hero Section - Typing Animation Subtitles
  heroSubtitles: [
    "Full Stack Developer",
    "Cloud Engineer",
    "DevOps Specialist",
    "Problem Solver",
    "Tech Enthusiast"
  ],

  // Orbital Animation Logos
  orbitalLogos: [
    {
      name: "AWS",
      localSrc: "assets/images/aws.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg"
    },
    {
      name: "Google Cloud",
      localSrc: "assets/images/gcp.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg"
    },
    {
      name: "OpenStack",
      localSrc: "assets/images/openstack.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/openstack/openstack-original.svg"
    },
    {
      name: "Kubernetes",
      localSrc: "assets/images/k8s.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg"
    },
    {
      name: "Docker",
      localSrc: "assets/images/docker.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
    },
    {
      name: "Jenkins",
      localSrc: "assets/images/jenkins.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg"
    },
    {
      name: "Git",
      localSrc: "assets/images/git.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
    },
    {
      name: "Python",
      localSrc: "assets/images/python.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
    }
  ],

  // About Section
  about: {
    description: `I'm a passionate Full Stack Developer with expertise in cloud technologies and DevOps practices. 
    With over 5 years of experience, I specialize in building scalable web applications and implementing 
    robust cloud infrastructure solutions. I love solving complex problems and staying up-to-date with 
    the latest technologies in the ever-evolving tech landscape.`
  },

  // Skills Section
  skills: [
    {
      name: "Python",
      localSrc: "assets/images/python_skill.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
    },
    {
      name: "JavaScript",
      localSrc: "assets/images/javascript.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
    },
    {
      name: "React",
      localSrc: "assets/images/react.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
    },
    {
      name: "Node.js",
      localSrc: "assets/images/nodejs.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
    },
    {
      name: "AWS",
      localSrc: "assets/images/aws_skill.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg"
    },
    {
      name: "Docker",
      localSrc: "assets/images/docker_skill.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
    },
    {
      name: "Kubernetes",
      localSrc: "assets/images/k8s_skill.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg"
    },
    {
      name: "Git",
      localSrc: "assets/images/git_skill.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
    },
    {
      name: "Linux",
      localSrc: "assets/images/linux_skill.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg"
    },
    {
      name: "SQL",
      localSrc: "assets/images/sql.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
    },
    {
      name: "CI/CD",
      localSrc: "assets/images/cicd.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg"
    },
    {
      name: "Prometheus",
      localSrc: "assets/images/prometheus.png",
      onlineSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg"
    }
  ],

  // Certificates Section
  certificates: [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      link: "https://aws.amazon.com/certification/"
    },
    {
      title: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2023",
      link: "https://www.cncf.io/certification/cka/"
    },
    {
      title: "Google Cloud Professional Cloud Architect",
      issuer: "Google Cloud",
      date: "2022",
      link: "https://cloud.google.com/certification"
    },
    {
      title: "Docker Certified Associate",
      issuer: "Docker Inc.",
      date: "2022",
      link: "https://www.docker.com/certification"
    }
  ],

  // Work History Section
  workHistory: [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Solutions Inc.",
      duration: "2022 - Present",
      description: "Leading development of cloud-native applications using React, Node.js, and AWS services. Implemented CI/CD pipelines and managed containerized deployments."
    },
    {
      title: "DevOps Engineer",
      company: "CloudTech Corp.",
      duration: "2020 - 2022",
      description: "Designed and maintained cloud infrastructure on AWS and GCP. Automated deployment processes and implemented monitoring solutions using Prometheus and Grafana."
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      duration: "2019 - 2020",
      description: "Developed responsive web applications using modern JavaScript frameworks. Collaborated with cross-functional teams to deliver high-quality software solutions."
    },
    {
      title: "Junior Developer",
      company: "WebDev Agency",
      duration: "2018 - 2019",
      description: "Built and maintained client websites using HTML, CSS, JavaScript, and PHP. Gained experience in database design and API integration."
    }
  ],

  // Education Section
  education: [
    {
      degree: "Master of Science in Computer Science",
      institution: "University of Technology",
      duration: "2016 - 2018",
      description: "Specialized in distributed systems and cloud computing. Thesis on microservices architecture and container orchestration."
    },
    {
      degree: "Bachelor of Science in Software Engineering",
      institution: "State University",
      duration: "2012 - 2016",
      description: "Comprehensive study of software development methodologies, algorithms, and data structures. Graduated Magna Cum Laude."
    },
    {
      degree: "High School Diploma",
      institution: "Central High School",
      duration: "2008 - 2012",
      description: "Focused on mathematics and computer science. Participated in programming competitions and robotics club."
    }
  ],

  // Projects Section
  projects: [
    {
      title: "E-commerce Platform",
      description: "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
      image: {
        localSrc: "assets/images/project_ecommerce.png",
        onlineSrc: "https://via.placeholder.com/400x250/4f46e5/ffffff?text=E-commerce+Platform"
      },
      viewLink: "https://example-ecommerce.com",
      codeLink: "https://github.com/yourusername/ecommerce-platform"
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, built using React, Express.js, and Socket.io. Includes team collaboration features.",
      image: {
        localSrc: "assets/images/project_task_app.png",
        onlineSrc: "https://via.placeholder.com/400x250/10b981/ffffff?text=Task+Management"
      },
      viewLink: "https://example-taskapp.com",
      codeLink: "https://github.com/yourusername/task-management"
    },
    {
      title: "Cloud Automation Tool",
      description: "Infrastructure as Code tool for automating cloud deployments. Built with Python, Terraform, and AWS SDK. Supports multi-cloud environments.",
      image: {
        localSrc: "assets/images/project_cloud_automation.png",
        onlineSrc: "https://via.placeholder.com/400x250/f59e0b/ffffff?text=Cloud+Automation"
      },
      viewLink: "https://example-cloudtool.com",
      codeLink: "https://github.com/yourusername/cloud-automation"
    }
  ],

  // Blog Posts Section
  blogPosts: [
    {
      title: "Building Scalable Microservices with Docker and Kubernetes",
      date: "2024-01-15",
      excerpt: "Learn how to design and deploy microservices architecture using containerization and orchestration tools for maximum scalability.",
      link: "https://yourblog.com/microservices-docker-kubernetes"
    },
    {
      title: "AWS Lambda Best Practices for Serverless Applications",
      date: "2023-12-20",
      excerpt: "Discover essential best practices for building efficient and cost-effective serverless applications using AWS Lambda.",
      link: "https://yourblog.com/aws-lambda-best-practices"
    },
    {
      title: "Modern CI/CD Pipelines with GitHub Actions",
      date: "2023-11-10",
      excerpt: "A comprehensive guide to setting up automated deployment pipelines using GitHub Actions for modern web applications.",
      link: "https://yourblog.com/github-actions-cicd"
    },
    {
      title: "React Performance Optimization Techniques",
      date: "2023-10-05",
      excerpt: "Explore advanced techniques to optimize React applications for better performance and user experience.",
      link: "https://yourblog.com/react-performance-optimization"
    }
  ],

  // Social Media Links
  socialMedia: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourprofile",
    twitter: "https://twitter.com/yourusername",
    facebook: "https://facebook.com/yourprofile"
  },

  // Contact Form Configuration
  contact: {
    formspreeEndpoint: "https://formspree.io/f/your-form-id", // Replace with your Formspree form ID
    successMessage: "Thank you for your message! I'll get back to you soon.",
    errorMessage: "Sorry, there was an error sending your message. Please try again."
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = appConfig;
}