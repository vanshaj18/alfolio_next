export const cvConfig = {
    first_name: "Vanshaj",
    middle_name: "",
    last_name: "Kerni",
    email: "vkerni@ph.iitr.ac.in",
    summary: "Physicist and AI researcher focused on the intersection of Scientific Machine Learning (SciML) and Astrophysics. Currently developing hybrid neural architectures for fluid dynamics and N-body simulations.",
    interests: ["SciML", "AI for Science", "Astronomy", "ML for Astrophysics", "Quantum Fluid Simulation"],
    keywords: "jekyll, academic-website, portfolio-website, SciML, Physics, IIT Roorkee",
  
    education: [
        {
          degree: "BS-MS in Physics and Mathematics",
          institution: "Indian Institute of Technology (IIT), Roorkee",
          location: "India",
          period: "20XX - 2025",
          details: "Earned 215 credits. Specialized in advanced physics and mathematics with laboratory work.",
        }
    ],

    work_experience: [
        {
          title: "AI Research Engineer / Developer",
          company: "Independent / Project Lead",
          location: "Remote",
          period: "2025 - Present",
          description: "Leading the development of an evaluation framework for RAG systems.",
          responsibilities: [
            "Designing a comprehensive testing suite focusing on prompt injection security and RAG faithfulness.",
            "Implementing automated reporting tools for industry-scale AI application monitoring.",
            "Architecting hybrid models (GRIMBA) for complex physical simulations."
          ],
        },
        {
          title: "Graduate Researcher",
          company: "IIT",
          location: "Roorkee, India",
          period: "20XX - 20XX",
          description: "Conducted intensive research in computational physics and mathematics.",
          responsibilities: [
            "Developed numerical simulations for quantum fluid flows and gravitating gas dynamics.",
            "Optimized algorithmic performance for large-scale physical datasets.",
            "Collaborated with cross-functional labs to integrate ML techniques into traditional physics pipelines."
          ],
        }
    ],

    // Scholar / Bibliometrics
    scholar: {
      last_name: "Kerni",
      first_name: ["Vanshaj", "V."],
      google_scholar_id: "YOUR_ID_HERE",
      orcid: "0000-0000-0000-0000",
    },
  
    // Publications
    publications: [
      {
        title: "Quantum Fluid Simulation via Neural Architectures",
        authors: ["Vanshaj Kerni", "Co-author Name"],
        journal: "Preprint / In Submission",
        year: 2026,
        link: "#",
        tags: ["Quantum Computing", "Fluid Dynamics"],
      },
    ],
  
    // Skills: Categorized for clarity
    skills: {
      programming: ["Python", "C++", "JavaScript", "LaTeX"],
      frameworks: ["PyTorch", "JAX", "TensorFlow", "DeepXDE", "Three.js"],
      scientific: ["PINNs", "Neural Operators", "Quantum Simulation", "Numerical Relativity"],
      tools: ["Docker", "HPC Clusters", "Git", "Jekyll"],
    },
  
    // Projects: Highlighting SciML & Research
    projects: [
      {
        name: "GRIMBA",
        description: "Developing a GRINN + MAMBA hybrid model for simulating gravitating gas flow and the three-body problem.",
        status: "Ongoing",
        technologies: ["PINNs", "Mamba", "SciML"],
      },
      {
        name: "RAG Evaluation Framework",
        description: "Building an industry-grade testing suite for RAG systems focusing on security and prompt structure.",
        status: "Active",
        technologies: ["LLMs", "NLP", "Python"],
      },
    ],
  
    // Outreach & Leadership
    outreach: [
      {
        role: "Author",
        organization: "Personal Project",
        description: "Writing 'What Happens After IIT', a book exploring the post-graduation realities of IITians.",
        year: "2025 - Present",
      },
    ],
  
    // Associations & Memberships
    associations: [
      {
        org: "Indian Institute of Technology, Roorkee",
        role: "Alumnus (BS-MS Physics & Mathematics)",
        period: "20XX - 20XX",
      },
      {
        org: "Relevant Scientific Society",
        role: "Student Member",
        period: "2024 - Present",
      },
    ],
  };