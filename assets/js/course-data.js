window.COURSE_DATA = {
  course: {
    code: "CIS 6270",
    title: "Discrete Generative Models",
    term: "Fall 2026",
    meeting: "Tuesdays and Thursdays, 8:30-10:00 a.m.",
    location: "Towne 337",
    canvas: "https://canvas.upenn.edu/courses/1948454",
    ed: "https://edstem.org/us/courses/104834",
    syllabusPdf: "assets/docs/cis6270-syllabus-fall-2026.pdf?v=20261012",
    updated: "December 3, 2026"
  },

  staff: [
    {
      name: "Pranam Chatterjee, Ph.D.",
      role: "Professor",
      affiliation: "Assistant Professor of Computer and Information Science\nAssistant Professor of Bioengineering",
      photo: "assets/images/staff/pranam-chatterjee.jpg",
      photoAlt: "Portrait of Pranam Chatterjee",
      email: "pranam@engineering.upenn.edu",
      officeHours: "Wednesdays, 5:00-6:00 p.m.",
      website: "https://chatterjeelab.com"
    },
    {
      name: "Sophie Vincoff",
      role: "Head Teaching Assistant",
      affiliation: "BE Ph.D. student, Chatterjee Lab",
      photo: "assets/images/staff/sophie-vincoff.jpg",
      photoAlt: "Portrait of Sophie Vincoff",
      email: "svincoff@engineering.upenn.edu",
      officeHours: "Mondays, 5:00-6:00 p.m."
    },
    {
      name: "Tong Chen",
      role: "Teaching Assistant",
      affiliation: "CIS Ph.D. student, Chatterjee Lab",
      photo: "assets/images/staff/tong-chen.jpg",
      photoAlt: "Portrait of Tong Chen",
      email: "chentong@engineering.upenn.edu",
      officeHours: "Thursdays, 5:00-6:00 p.m."
    },
    {
      name: "Rosie Zhang",
      role: "Teaching Assistant",
      affiliation: "CIS Ph.D. student, Chatterjee Lab",
      photo: "assets/images/staff/rosie-zhang.jpg",
      photoAlt: "Portrait of Rosie Zhang",
      email: "roxiez@engineering.upenn.edu",
      officeHours: "Tuesdays, 5:00-6:00 p.m."
    }
  ],

  assignments: [
    {
      title: "Project 1 - Continuous Generative Models",
      weight: "15%",
      due: "September 29, 2026 at 8:30 a.m.",
      defense: "September 30, 2026",
      description: "A two-modality empirical study comparing continuous flow matching and diffusion under a matched protocol, with guided generation and an ablated methodological innovation.",
      status: "Available",
      resources: [
        { label: "Project Description", url: "assets/docs/projects/cis6270-fall-2026-project-1-description.pdf" },
        { label: "Paper Template", url: "assets/docs/projects/cis6270-fall-2026-project-1-paper-template.pdf" },
        { label: "LaTeX (zip)", url: "assets/docs/projects/cis6270-fall-2026-project-1-latex.zip" }
      ]
    },
    {
      title: "Project 2 - Discrete Generative Models: ICML-Ready Paper",
      weight: "40%",
      due: "December 3, 2026 at 8:30 a.m.",
      defense: "December 4, 2026",
      description: "Develop a novel discrete generative formulation and produce an ICML submission-ready paper and code repository. An ICML-ready paper outline is due November 10, 2026 at 8:30 a.m.",
      status: "Available",
      resources: [
        { label: "Project Description", url: "assets/docs/projects/cis6270-fall-2026-project-2-description.pdf?v=20261022" },
        { label: "Paper Template", url: "assets/docs/projects/cis6270-fall-2026-project-2-paper-template.pdf" },
        { label: "LaTeX (zip)", url: "assets/docs/projects/cis6270-fall-2026-project-2-latex.zip?v=20261022" }
      ]
    }
  ],

  exams: [
    {
      title: "Exam 1",
      weight: "15%",
      date: "2026-10-08",
      displayDate: "October 8, 2026",
      status: "Available",
      practiceStatus: "Available",
      formulaSheet: {
        status: "Available",
        label: "Exam 1 Formula Sheet",
        url: "assets/docs/exams/cis6270-fall-2026-exam-1-formula-reference.pdf?v=20261012"
      },
      description: "Material taught from August 25 through September 29: mathematical foundations, maps and changes of variables, ODEs and probability conservation, flow matching, SDEs, continuous diffusion, score matching, DDPMs, guidance, masked diffusion, and MDLM foundations",
      resources: [
        { label: "Exam 1", url: "assets/docs/exams/cis6270-fall-2026-exam-1.pdf" },
        { label: "Exam 1 - Key", url: "assets/docs/exams/cis6270-fall-2026-exam-1-key.pdf" },
        { label: "Practice Exam 1", url: "assets/docs/exams/cis6270-fall-2026-practice-exam-1.pdf" },
        { label: "Practice Exam 1 - Key", url: "assets/docs/exams/cis6270-fall-2026-practice-exam-1-key.pdf" }
      ]
    },
    {
      title: "Exam 2",
      weight: "20%",
      date: "2026-11-19",
      displayDate: "November 19, 2026",
      status: "Available",
      practiceStatus: "Available",
      formulaSheet: {
        status: "Available",
        label: "Exam 2 Formula Sheet",
        url: "assets/docs/exams/cis6270-fall-2026-exam-2-formula-reference.pdf?v=20261119-2"
      },
      description: "Cumulative coverage of all material taught from August 25 through November 17: mathematical foundations, continuous flow and diffusion models, discrete diffusion, discrete flow matching, guidance, and flow maps",
      resources: [
        { label: "Exam 2", url: "assets/docs/exams/cis6270-fall-2026-exam-2.pdf" },
        { label: "Exam 2 - Key", url: "assets/docs/exams/cis6270-fall-2026-exam-2-key.pdf" },
        { label: "Practice Exam 1", url: "assets/docs/exams/cis6270-fall-2026-exam-2-practice-1.pdf" },
        { label: "Practice Exam 1 - Solutions", url: "assets/docs/exams/cis6270-fall-2026-exam-2-practice-1-solutions.pdf" },
        { label: "Practice Exam 2", url: "assets/docs/exams/cis6270-fall-2026-exam-2-practice-2.pdf" },
        { label: "Practice Exam 2 - Solutions", url: "assets/docs/exams/cis6270-fall-2026-exam-2-practice-2-solutions.pdf" }
      ]
    }
  ],

  lectures: [
    {
      number: 1,
      dates: ["2026-08-25"],
      date: "August 25, 2026",
      title: "Probability Foundations",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-1.1-2026-08-25.pdf" }
      ]
    },
    {
      number: 2,
      dates: ["2026-08-27"],
      date: "August 27, 2026",
      title: "The Probability Simplex and Linear Algebra",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-1.2-2026-08-27.pdf" }
      ]
    },
    {
      number: 3,
      dates: ["2026-09-01"],
      date: "September 1, 2026",
      title: "Maps, Pushforwards, and Changes of Variables",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-1.3-2026-09-01.pdf" }
      ]
    },
    {
      number: 4,
      dates: ["2026-09-03"],
      date: "September 3, 2026",
      title: "Vector Fields, Probability Conservation, and Optimization",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-1.4-2026-09-03.pdf" }
      ]
    },
    {
      number: 5,
      dates: ["2026-09-08"],
      date: "September 8, 2026",
      title: "ODEs and Continuous Probability Transport",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-2.1-2026-09-08.pdf" }
      ]
    },
    {
      number: 6,
      dates: ["2026-09-10"],
      date: "September 10, 2026",
      title: "Flow Matching",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-2.2-2026-09-10.pdf" }
      ]
    },
    {
      number: 7,
      dates: ["2026-09-15"],
      date: "September 15, 2026",
      title: "SDEs, Fokker-Planck, and Score Matching",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-2.3-3.1-2026-09-15.pdf" }
      ]
    },
    {
      number: 8,
      dates: ["2026-09-17"],
      date: "September 17, 2026",
      title: "Reverse-Time Diffusion and DDPMs",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-3.2-2026-09-17.pdf" }
      ]
    },
    {
      number: 9,
      dates: ["2026-09-22"],
      date: "September 22, 2026",
      title: "Diffusion Paths and Probability-Flow ODE",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-3.3-2026-09-22.pdf" }
      ]
    },
    {
      number: 10,
      dates: ["2026-09-24"],
      date: "September 24, 2026",
      title: "Guidance for Continuous Generative Models",
      links: [
        {
          label: "Lecture Slides",
          url: "assets/docs/lectures/cis6270-lecture-3.4-2026-09-24.pdf"
        }
      ]
    },
    {
      number: 11,
      dates: ["2026-09-29"],
      date: "September 29, 2026",
      title: "Masked Diffusion and MDLM",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-4.1-2026-09-29.pdf" }
      ]
    },
    {
      number: 12,
      dates: ["2026-10-06"],
      date: "October 6, 2026",
      title: "Continuous-Time Markov Chains",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-4.2-2026-10-06.pdf" }
      ]
    },
    {
      number: 13,
      dates: ["2026-10-13"],
      date: "October 13, 2026",
      title: "Reverse Rates, Guidance, and the Rate-Matching Loss",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-4.3-2026-10-13.pdf" }
      ]
    },
    {
      number: 14,
      dates: ["2026-10-15"],
      date: "October 15, 2026",
      title: "Discrete Diffusion Models and Guided Sequence Generation",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-4.4-2026-10-15.pdf" }
      ]
    },
    {
      number: 15,
      dates: ["2026-10-20"],
      date: "October 20, 2026",
      title: "Learned Rates, Planners, and Guided Sequence Generation",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-4.5-2026-10-20.pdf" }
      ]
    },
    {
      number: 16,
      dates: ["2026-10-27"],
      date: "October 27, 2026",
      title: "Discrete Flow Matching with Jump Rates",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-5.1-2026-10-27.pdf" }
      ]
    },
    {
      number: 17,
      dates: ["2026-10-29"],
      date: "October 29, 2026",
      title: "Correctors, Kinetic-Optimal Paths, and Edit Flows",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-5.2-2026-10-29.pdf" }
      ]
    },
    {
      number: 18,
      dates: ["2026-11-03"],
      date: "November 3, 2026",
      title: "Dirichlet, Fisher-Rao, and Gumbel-Softmax Flows",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-5.3-2026-11-3.pdf" }
      ]
    },
    {
      number: 19,
      dates: ["2026-11-05"],
      date: "November 5, 2026",
      title: "Guidance and Multi-Objective Refinement",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-5.4-2026-11-5.pdf" }
      ]
    },
    {
      number: 20,
      dates: ["2026-11-10"],
      date: "November 10, 2026",
      title: "Rectification, Flow Maps, and the Three Training Identities",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-5.5-6.1-2026-11-10.pdf" }
      ]
    },
    {
      number: 21,
      dates: ["2026-11-12"],
      date: "November 12, 2026",
      title: "Consistency, Distillation, and Discrete Flow Maps",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-6.2-2026-11-12.pdf" }
      ]
    },
    {
      number: 22,
      dates: ["2026-11-17"],
      date: "November 17, 2026",
      title: "Self-Distillation, MeanFlow, and Shortcut Models",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-6.3-2026-11-17.pdf" }
      ]
    },
    {
      number: 23,
      dates: ["2026-12-01"],
      date: "December 1, 2026",
      title: "Flow Maps for Discrete and Conditional Generation",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-6.4-2026-12-01.pdf" }
      ]
    },
    {
      number: 24,
      dates: ["2026-12-03"],
      date: "December 3, 2026",
      title: "Optimal Transport and Schrödinger Bridges",
      links: [
        { label: "Lecture Slides", url: "assets/docs/lectures/cis6270-lecture-7.1-2026-12-03.pdf" }
      ]
    }
  ],

  schedule: [
    { date: "2026-08-25", displayDate: "Tue, Aug 25", type: "lecture", title: "Probability Foundations", details: "Course logistics and roadmap; continuous and discrete state spaces; probability distributions; expectation and Monte Carlo estimation; joint, marginal, and conditional probability; Bayes’ rule." },
    { date: "2026-08-27", displayDate: "Thu, Aug 27", type: "lecture", title: "The Probability Simplex and Linear Algebra", details: "Probability vectors and simplex geometry; logits and softmax; vectors and matrices; linear transformations; eigenvalues, eigenvectors, diagonalization, and matrix exponentials." },
    { date: "2026-09-01", displayDate: "Tue, Sep 1", type: "lecture", title: "Maps, Pushforwards, and Changes of Variables", details: "Maps, inverse maps, and composition; pushforward distributions; derivatives and Jacobians; determinants and local volume change; finite change of variables." },
    { date: "2026-09-03", displayDate: "Thu, Sep 3", type: "lecture", title: "Vector Fields, Probability Conservation, and Optimization", details: "Gradients, directional derivatives, vector fields, divergence, and the continuity equation; entropy, cross-entropy, KL divergence, constrained optimization, and the complete generative-model framework." },
    { date: "2026-09-08", displayDate: "Tue, Sep 8", type: "lecture", title: "ODEs and Continuous Probability Transport", details: "Ordinary differential equations, velocity fields, flow maps, Euler’s method, numerical integration, conservation of probability, the continuity equation, instantaneous change of variables, and continuous normalizing flows." },
    { date: "2026-09-10", displayDate: "Thu, Sep 10", type: "lecture", title: "Flow Matching", details: "Endpoint couplings, probability paths and interpolants, conditional and marginal velocities, the flow-matching regression objective, conditional-expectation derivation, sampling, neural parametrization, and implementation.", milestone: "Project 1 assigned" },
    { date: "2026-09-15", displayDate: "Tue, Sep 15", type: "lecture", title: "SDEs, Fokker-Planck, and Score Matching", details: "Flow-matching recap, Brownian motion, stochastic differential equations, drift and diffusion, Ito's lemma, the Fokker-Planck equation, variance-preserving diffusion, Gaussian scores, and denoising score matching." },
    { date: "2026-09-17", displayDate: "Thu, Sep 17", type: "lecture", title: "Reverse-Time Diffusion and DDPMs", details: "Noise prediction, score-driven sampling, reverse-time SDEs, DDPM forward transitions and posteriors, the learned reverse mean, time-conditioned networks, U-Nets, and DDPM training and sampling." },
    { date: "2026-09-22", displayDate: "Tue, Sep 22", type: "lecture", title: "Diffusion Paths and Probability-Flow ODE", details: "DDPM training and sampling, latent diffusion, AMP-Diffusion, probability-flow ODEs, and deterministic sampling." },
    { date: "2026-09-24", displayDate: "Thu, Sep 24", type: "lecture", title: "Guidance for Continuous Generative Models", details: "Conditional scores, classifier guidance, classifier-free guidance, reward guidance, conditional flow matching, multi-objective guidance, time-dependent property reliability, and guided latent flow and diffusion models." },
    { date: "2026-09-29", displayDate: "Tue, Sep 29", type: "lecture", title: "Masked Diffusion and MDLM", details: "Discrete sequence corruption, absorbing masks, exact reverse reveal probabilities, clean-token prediction, the masked diffusion ELBO, continuous-time weighting, and MDLM training and sampling.", milestone: "Project 1 code and writeup due at 8:30 a.m." },
    { date: "2026-09-30", displayDate: "Wed, Sep 30", type: "defense", title: "Project 1 Defenses", details: "Continuous Generative Models: 10-minute presentation and 20-minute Q&A per group." },
    { date: "2026-10-01", displayDate: "Thu, Oct 1", type: "break", title: "Fall Term Break", details: "October 1-4; no class." },
    { date: "2026-10-06", displayDate: "Tue, Oct 6", type: "lecture", title: "Continuous-Time Markov Chains", details: "Jump rates and rate matrices, waiting times, the master equation, matrix exponentials and transition kernels, masking and uniform noise as rate matrices, and stationary distributions." },
    { date: "2026-10-08", displayDate: "Thu, Oct 8", type: "exam", title: "Exam 1", details: "Material taught August 25-September 29: mathematical foundations, maps and changes of variables, ODEs and probability conservation, flow matching, SDEs, continuous diffusion, score matching, DDPMs, guidance, masked diffusion, and MDLM foundations.", links: [
      { label: "Exam 1", url: "assets/docs/exams/cis6270-fall-2026-exam-1.pdf" },
      { label: "Exam 1 - Key", url: "assets/docs/exams/cis6270-fall-2026-exam-1-key.pdf" }
    ] },
    { date: "2026-10-13", displayDate: "Tue, Oct 13", type: "lecture", title: "Reverse Rates, Guidance, and the Rate-Matching Loss", details: "Reverse rates as probability ratios, the denoiser parametrization, Doob's h-transform for guidance, the path KL as a sum of rate errors, the rate-matching likelihood bound, and sampling with correctors." },
    { date: "2026-10-15", displayDate: "Thu, Oct 15", type: "lecture", title: "Discrete Diffusion Models and Guided Sequence Generation", details: "Structured and uniform corruption, score entropy, D3PM, SEDD, and block diffusion." },
    { date: "2026-10-20", displayDate: "Tue, Oct 20", type: "lecture", title: "Learned Rates, Planners, and Guided Sequence Generation", details: "Learned per-token rates, simplex diffusion, a full implementation for DNA, planner-guided sampling, guided peptide design, and any-length generation." },
    { date: "2026-10-22", displayDate: "Thu, Oct 22", type: "break", title: "No lecture", details: "Project 2 discussion; no lecture.", milestone: "Project 2 assigned" },
    { date: "2026-10-27", displayDate: "Tue, Oct 27", type: "lecture", title: "Discrete Flow Matching with Jump Rates", details: "Probability paths, jump rates as probability velocities, the master equation as a continuity equation, couplings and mixture paths, and conditional and marginal velocities." },
    { date: "2026-10-29", displayDate: "Thu, Oct 29", type: "lecture", title: "Correctors, Kinetic-Optimal Paths, and Edit Flows", details: "Denoiser training and cross-entropy, schedules and sample quality, Euler sampling, backward-velocity correctors, and kinetic-optimal paths." },
    { date: "2026-11-03", displayDate: "Tue, Nov 3", type: "lecture", title: "Dirichlet, Fisher-Rao, and Gumbel-Softmax Flows", details: "Kinetic-optimal paths with token distances, insertions and deletions with Edit Flows, simplex-valued states, Dirichlet flow matching, Fisher-Rao geometry and spherical geodesics, and Gumbel-Softmax flow matching." },
    { date: "2026-11-05", displayDate: "Thu, Nov 5", type: "lecture", title: "Guidance and Multi-Objective Refinement", details: "Discrete Guidance as an exact Doob h-transform, guidance strength, a first-order Taylor approximation of the likelihood ratio, multi-objective guidance, and reward-tilted editing." },
    { date: "2026-11-10", displayDate: "Tue, Nov 10", type: "lecture", title: "Rectification, Flow Maps, and the Three Training Identities", details: "Reflow and endpoint recoupling, total correlation, Metropolis-Hastings refinement, finite-interval flow maps, the identity, cocycle, and tangent axioms, and the Jacobian of the flow map.", milestone: "Project 2 outline due at 8:30 a.m." },
    { date: "2026-11-12", displayDate: "Thu, Nov 12", type: "lecture", title: "Consistency, Distillation, and Discrete Flow Maps", details: "The Jacobian equation and Liouville's formula, density transport along the flow, average-velocity flow maps, the Lagrangian, Eulerian, and composition training identities, consistency models, and distillation." },
    { date: "2026-11-17", displayDate: "Tue, Nov 17", type: "lecture", title: "Self-Distillation, MeanFlow, and Shortcut Models", details: "Flow map self-distillation, Lagrangian, Eulerian, and composition residuals, MeanFlow, shortcut models, consistency models, trajectory error bounds, and discrete versus continuous states for token generation." },
    { date: "2026-11-19", displayDate: "Thu, Nov 19", type: "exam", title: "Exam 2", details: "Cumulative coverage of all material taught from August 25 through November 17: mathematical foundations, continuous flow and diffusion models, discrete diffusion, discrete flow matching, guidance, and flow maps.", links: [
      { label: "Exam 2", url: "assets/docs/exams/cis6270-fall-2026-exam-2.pdf" },
      { label: "Exam 2 - Key", url: "assets/docs/exams/cis6270-fall-2026-exam-2-key.pdf" }
    ] },
    { date: "2026-11-24", displayDate: "Tue, Nov 24", type: "break", title: "No class", details: "" },
    { date: "2026-11-26", displayDate: "Thu, Nov 26", type: "break", title: "Thanksgiving Break", details: "November 26-29; no class." },
    { date: "2026-12-01", displayDate: "Tue, Dec 1", type: "lecture", title: "Flow Maps for Discrete and Conditional Generation", details: "Flow map language models, categorical flow maps, strong stochastic flow maps, reward guidance, posterior sampling, and expanding flow maps for outputs of varying size." },
    { date: "2026-12-03", displayDate: "Thu, Dec 3", type: "lecture", title: "Optimal Transport and Schrödinger Bridges", details: "Couplings, entropy-regularized optimal transport, and Sinkhorn iterations. Continuous and discrete Schrödinger bridges, score and flow matching, and branching and interacting bridges for cell populations and molecular dynamics.", milestone: "Project 2 code and paper due at 8:30 a.m." },
    { date: "2026-12-04", displayDate: "Fri, Dec 4", type: "defense", title: "Project 2 Defenses", details: "ICML-Ready Paper: 10-minute presentation and 20-minute Q&A per group." }
  ]
};
