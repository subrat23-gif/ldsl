// Edit this file to update the website. Use "" for links or images you don't have yet.
// To add a student, copy any row into the appropriate list and edit the values.
// Put photos in assets/ and use a relative path such as "assets/student.jpg".
const lab = {
  name: "Learning and Decision Sciences Lab",
  email: "vivekdeulkar@iiserb.ac.in",
  pi: {
    name: "Dr. Vivek Deulkar", title: "Assistant Professor", photo: "assets/vivek.jpg",
    interests: "My research interests are decision-making in dynamic and uncertain environments- reinforcement learning, optimization and control with application focus on renewable integration, electricity markets, and applying artificial intelligence to energy systems.",
    links: {"Personal website": "https://vivekdeulkar.github.io/", "Google Scholar": "https://scholar.google.com/citations?user=sfjYZBwAAAAJ&hl=en", "LinkedIn": "https://www.linkedin.com/in/vivekdeulkar/"}
  },
  students: {
    "PhD students": [
      {name:"PhD student 1", topic:"Research interests to be added", photo:"", url:""},
      {name:"PhD student 2", topic:"Research interests to be added", photo:"", url:""}
    ],
    "BS students": [
      {name:"BS student 1", topic:"Research interests to be added", photo:"", url:""},
      {name:"BS student 2", topic:"Research interests to be added", photo:"", url:""},
      {name:"BS student 3", topic:"Research interests to be added", photo:"", url:""}
    ],
    "BTech students": [
      {name:"BTech student 1", topic:"Research interests to be added", photo:"", url:""},
      {name:"BTech student 2", topic:"Research interests to be added", photo:"", url:""},
      {name:"BTech student 3", topic:"Research interests to be added", photo:"", url:""}
    ]
  },
  about: "We study how systems learn from data and make decisions when the future is uncertain.",
  overview: "At IISER Bhopal, we bring together reinforcement learning, optimization and control to study complex systems. Our applications include integrating renewable energy into power grids, operating energy storage and understanding electricity markets.",
  research: [
    {name:"Machine Learning and Reinforcement Learning", text:"How can an agent learn to make a sequence of decisions from limited experience? We develop model-based and model-free algorithms that learn safely and efficiently, even when the agent faces many possible states and actions."},
    {name:"Control and Dynamical Systems", text:"We design controllers for systems that face noise, uncertain conditions and physical limits. We combine state estimation with robust, adaptive and model predictive control to keep those systems stable and safe."},
    {name:"Optimization and Decision Making", text:"We study how a decision today changes the options available tomorrow. We use convex and nonconvex optimization, dynamic programming and optimal control to find strategies that perform reliably with incomplete information."},
    {name:"Stochastic Systems and Data-Driven Modeling", text:"We use probability and statistical inference to uncover hidden dynamics in noisy data. Simulations and digital twins help us test predictions and coordinate decisions across large networks."},
    {name:"Data-Driven Modeling of System Degradation", text:"We combine physical models with operating data to estimate how equipment ages. Cycle counting helps us track cumulative wear and design control strategies that extend service life while preserving safety and performance."}
  ],
  // Newest event first. Set news to an empty string to omit an event from Home.
  events: [
    {date:"25 July 2026", name:"Symposium on AI in Energy Systems", location:"IISER Bhopal", news:"IISER Bhopal hosts a symposium on AI in energy systems", description:"Dr. Vivek Deulkar convened a symposium bringing researchers, industry speakers and students together to discuss AI in energy systems. Students presented their work in three-minute talks.", url:""},
    {date:"30 December 2025", name:"Learning and Decision-Making for Energy Storage Systems under Renewable Uncertainty", location:"IIT Hyderabad", news:"Dr. Vivek Deulkar speaks at IIT Hyderabad on energy storage under renewable uncertainty", description:"Dr. Deulkar discussed how to manage energy storage when wind and solar power fluctuate.", url:"https://www.cse.iith.ac.in/talks/2025-12-30-Systems%28IV%29.html"}
  ],
  // Change placeholder to false when adding a real publication. Types: Journal, Conference, Preprint.
  publications: [
    {year:"2026", type:"Journal", title:"Journal article title", authors:"Author names", venue:"Journal name", url:"", code:"", placeholder:true},
    {year:"2026", type:"Conference", title:"Conference paper title", authors:"Author names", venue:"Conference name", url:"", code:"", placeholder:true},
    {year:"2025", type:"Preprint", title:"Preprint title", authors:"Author names", venue:"Preprint archive", url:"", code:"", placeholder:true}
  ],
  courses: [
    {code:"Course code", term:"Semester and year", name:"Undergraduate course title", info:"Course description to be added.", url:"", placeholder:true},
    {code:"Course code", term:"Semester and year", name:"Graduate course title", info:"Course description to be added.", url:"", placeholder:true}
  ],
  projects: [
    {name:"Thesis project title", student:"Student name", description:"Project summary to be added.", url:"", placeholder:true},
    {name:"Semester project title", student:"Student name", description:"Project summary to be added.", url:"", placeholder:true}
  ],
  openings: [
    "PhD admissions through the regular IISER Bhopal selection cycle",
    "BS-MS thesis projects and MTech dissertations (IISER Bhopal students)",
    "Summer and semester research internships (external applicants)"
  ]
};
