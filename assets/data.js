/* ------------------------------------------------------------------
   All site content lives here. Edit this file; you never need to touch
   index.html or main.js to add a paper, project, student or news item.
   Anything marked TODO is a placeholder for you to fill or verify.
------------------------------------------------------------------- */

window.SITE = {
  name: "Temitope Amosa",            // TODO: confirm how you want your name shown
  shortName: "Temi",
  role: "Ph.D. Student, Industrial Engineering",
  affiliation: "MARS Lab, Edwardson School of Industrial Engineering, Purdue University",
  email: "tamosa@purdue.edu",
  photo: "assets/img/temi.jpg",       // square image works best
  cv: "",                             // e.g. "assets/cv.pdf"
  links: [   // paste YOUR profile URLs; empty ones show as grey placeholders
    { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=Lloa6s4AAAAJ&view_op=list_works&sortby=pubdate" },
    { label: "GitHub", url: "https://github.com/hebrotem" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tamosa/" },
    { label: "Twitter", url: "https://x.com/real_tope" }
  ],

  subtitle: "Ph.D. Student, Industrial Engineering, Purdue University",

  /* Bio paragraphs. These are yours, so simple HTML links are allowed: <a href="...">text</a> */
  bio: [
    'I\'m a Ph.D. student at <a href="https://www.purdue.edu">Purdue University</a> in the MARS Lab, advised by Professor Yu She and co-advised by Professor <a href="https://quan-luu.github.io/">Quan Luu</a> (University of Nebraska–Lincoln).',
    'I received my M.Sc. in Electrical and Electronic Engineering from <a href="https://www.utp.edu.my">Universiti Teknologi PETRONAS</a>, and my B.Eng. in Computer Engineering.',
    'I am looking for Research Scientist and Robot Learning roles in industry after my Ph.D.'
  ],

  /* Research section: intro paragraph, then numbered directions (bold lead + text). */
  research: {
    intro: "My research asks how robots can manipulate objects reliably when vision alone is not enough: when the gripper hides the contact, the fit is tight, or the object slips. I develop representations and learning algorithms that combine what a robot sees with what it feels, and I evaluate them on contact-rich tasks such as insertion, assembly and sorting.",
    items: [
      { lead: "Visual–tactile representation learning.", text: "I study how to align and fuse vision and touch so that a policy uses each where it helps. My work examines when cross-modal alignment helps or hurts diffusion policies, and how conditioning on the robot's own actions changes what touch means." },
      { lead: "Refining manipulation policies with reinforcement learning.", text: "Imitation learning gets a policy close; reinforcement learning can make it reliable. I study online and offline RL refinement of visuotactile diffusion policies, and which tactile representations benefit most." },
      { lead: "World models and tactile simulation.", text: "I study what vision–tactile world models need to predict contact well, and build simulated tactile signals, including event-based touch, so policies can be trained at scale before going to hardware." },
      { lead: "Safe and deployable robot systems.", text: "With collaborators, I work on checking language-driven robot plans for safety before execution, and I lead a student team building a mobile bimanual robot that rearranges tables and chairs." }
    ]
  },

  advisors: [
    { name: "Dr. Yu She", note: "Advisor, Purdue IE", url: "" },
    { name: "Dr. Quan Luu", note: "Co-advisor, UNL ECE", url: "" }
  ],
  interests: [
    "Visuotactile policy learning",
    "Diffusion and flow-matching policies",
    "RL refinement of imitation policies",
    "Tactile simulation and sim-to-real",
    "World models for contact-rich manipulation",
    "Mobile bimanual manipulation"
  ],

  /* Newest first. Keep each item to one sentence. isNew: true adds a "new" tag.
   The list scrolls once it is longer than about five items. */
  news: [
    { date: "Dec 2026", text: "Submitted an extended abstract to RSS 2027.", isNew: true },
    { date: "Dec 2026", isNew: true, text: "Feel2Improve, on RL refinement of visuotactile diffusion policies, is coming to arXiv soon." },
    { date: "Nov 2026", text: "LuxTac, an open-source optical tactile skin with three-axis force sensing, is out on arXiv." },
    { date: "2026", text: "Reviewing for IEEE ICRA 2027 and RSS 2027." },
    { date: "2026", text: "Organized ICON Student Lunch sessions in Fall hosting Prof. Nikolaus Correll (N.D) and Faraz Yousuf (Eli Lilly)." },
    { date: "2025", text: "Received an NSF Student Attendee Scholarship for PECI 2025." }
  ],

  /* image: teaser shown left of each paper (gif/jpg/png/mp4). Without one, a small drawn placeholder shows.
   bibtex: paste a BibTeX entry to get a [BibTeX] button with a copy box.
   type: "preprint" | "journal" | "conference" | "workshop"
     Put your own name exactly as in `name` above and it is bolded automatically.
     links: project (website), arxiv, video, code always show (grey until filled); pdf shows when set. */
  publications: [
    {
      title: "Feel2Improve: Understanding RL Refinement of Visuotactile Diffusion Policies",
      authors: "Temitope Amosa, Md Rakibul Islam Prince, Quan Khanh Luu, Yu She",
      venue: "Preprint, arXiv (coming soon)",   // TODO: update with arXiv ID / journal once out
      year: 2026, type: "preprint", featured: true,
      summary: "A study of how reinforcement learning refines visuotactile diffusion policies trained on the ManiFeel benchmark, compared across tactile representations.",
      links: { project: "", arxiv: "", video: "", code: "" },   // website / arXiv / video / code URLs
      image: "assets/img/feel2improve.mp4",
      poster: "assets/img/feel2improve.jpg",
      bibtex: ""   // paste the BibTeX entry here to enable the [BibTeX] button
    },
    {
      title: "ContactWorld: What Matters in Vision-Tactile World Models for Contact-Rich Manipulation",
      authors: "Zhiyuan Zhang*, Pokuang Zhou*, Kaidi Zhang, Adeesh Desai, Temitope Amosa, Davood Soleymanzadeh, Jiuzhou Lei, Minghui Zheng, Yu She",
      venue: "Under Review",
      year: 2026, type: "preprint", featured: true,
      presented: [   // workshops / talks; add url to make one a link, badge: "Oral" / "Best Paper" for a tag
        { text: "IROS 2026 Workshop on Scalable Tactile Sensing for Dexterous Manipulation", url: "" },
        { text: "CoRL 2026 Workshop on Physical World Modeling (PhysWM)", url: "" }
      ],
      summary: "ContactWorld reveals that representation structure matters, tactile benefits depend on cross-modal compatibility, and tactile sensing becomes increasingly valuable for long-horizon planning.",
      links: {
        project: "https://contact-world.github.io/",
        arxiv: "https://arxiv.org/abs/2606.13877",
        video: "https://drive.google.com/file/d/1kWCeB5C1ebT7S4B8_Ge6phriIfrAhvMx/view",
        code: "https://github.com/PokuangZhou/ContactWorld"
      },
      image: "assets/img/contactworld.mp4",
      poster: "assets/img/contactworld.jpg",
      bibtex: ""
    },

    {
      title: "LuxTac: A Flexible, Scalable, and Open-Source Optical Taxel Array with Distributed Three-Axis Force Sensing for Tactile Robot Learning",
      authors: "Md Rakibul Islam Prince, John Pelan, Zhiyuan Zhang, Adyaa Khera, Katherine Pesetski, Adeesh Desai, Akimizu Sugiyama, Minwoo Ki, Benjamin Capelle, Temitope Amosa, Zijie Xu, Yihan Huang, Taehun Chung, Long Wang, Wei Li, Shaoting Lin, Yu She",
      venue: "arXiv preprint",
      year: 2026, type: "preprint",
      summary: "LuxTac is a thin, flexible tactile skin built from off-the-shelf parts that measures normal and shear force at every taxel, and adding it to a robot policy improves peg-in-hole success over vision alone.",
      links: {
        project: "https://luxtac.github.io/",
        arxiv: "https://arxiv.org/abs/2611.23575",
        video: "",
        code: ""          // code and hardware marked "coming soon" on the project page
      },
      image: "assets/img/luxtac.mp4", poster: "assets/img/luxtac.jpg",
      bibtex: `@misc{prince2026luxtacflexiblescalableopensource,
  title={LuxTac: A Flexible, Scalable, and Open-Source Optical Taxel Array with Distributed Three-Axis Force Sensing for Tactile Robot Learning},
  author={Md Rakibul Islam Prince and John Pelan and Zhiyuan Zhang and Adyaa Khera and Katherine Pesetski and Adeesh Desai and Akimizu Sugiyama and Minwoo Ki and Benjamin Alan Capelle and Temitope Ibrahim Amosa and Zijie Xu and Yihan Huang and Taehun Chung and Long Wang and Wei Li and Shaoting Lin and Yu She},
  year={2026},
  eprint={2611.23575},
  archivePrefix={arXiv},
  primaryClass={cs.RO},
  url={https://arxiv.org/abs/2611.23575}
}`
    },
    {
      title: "Pre-Execution Safety Gate for LLM-Controlled Robot Systems",
      authors: "Ike Obi, Vishnunandan LN Venkatesh, Weizheng Wang, Ruiqi Wang, Dayoon Suh, Temitope Amosa, Wonse Jo, Byung-Cheol Min",
      venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)",
      year: 2026, type: "conference",
      summary: "SafeGate, a neurosymbolic safety layer grounded in the ISO 13482 standard, screens natural-language commands before an LLM turns them into robot code, and Task Safety Contracts keep checking invariants, guards and abort conditions while the task runs.",
      links: { project: "", arxiv: "https://arxiv.org/abs/2604.05427", video: "", code: "" },   // website / arXiv / video / code URLs
      image: "assets/img/safegate.jpg", poster: "",
      bibtex: ""
    },

    {
      title: "SafePlan: Leveraging Formal Logic and Chain-of-Thought Reasoning for Enhanced Safety in LLM-based Robotic Task Planning",
      authors: "Ike Obi, Vishnunandan LN Venkatesh, Weizheng Wang, Ruiqi Wang, Dayoon Suh, Temitope Amosa, Wonse Jo, Byung-Cheol Min",
      venue: "arXiv preprint arXiv:2503.06892",
      year: 2025, type: "preprint",
      summary: "SafePlan combines formal logic with chain-of-thought reasoners to screen task prompts, task plans and task allocations from LLM-based robot systems, cutting acceptance of harmful prompts by 90.5% while still accepting most safe tasks.",
      links: { project: "", arxiv: "https://arxiv.org/abs/2503.06892", video: "", code: "" },   // website / arXiv / video / code URLs
      image: "", poster: "",
      bibtex: ""
    }
    /* TODO: add your earlier (M.Sc.-era) journal papers from Google Scholar here.
       Copy one of the blocks above and change the fields. */
  ],

  /* Students section is hidden. Set showStudents: true to show it again. */
  showStudents: false,

  /* Students you supervise. status: "current" or "alumni".
     TODO: replace the six placeholders with real names, programs and projects. */
  students: [
    { name: "Student name", program: "Program, institution", project: "Project title", since: "2026", photo: "", url: "", status: "current" },
    { name: "Student name", program: "Program, institution", project: "Project title", since: "2026", photo: "", url: "", status: "current" },
    { name: "Student name", program: "Program, institution", project: "Project title", since: "2026", photo: "", url: "", status: "current" },
    { name: "Student name", program: "Program, institution", project: "Project title", since: "2026", photo: "", url: "", status: "current" },
    { name: "Student name", program: "Program, institution", project: "Project title", since: "2026", photo: "", url: "", status: "current" },
    { name: "Student name", program: "Program, institution", project: "Project title", since: "2026", photo: "", url: "", status: "current" }
  ],

  awards: [
    { year: "2025", text: "NSF Student Attendee Scholarship, PECI 2025" },
    { year: "2024", text: "CVPR 2024 Travel Award" },
    { year: "M.Sc.", text: "Graduate Assistantship and Graduate Research Assistantship, Universiti Teknologi PETRONAS" }
  ],
  service: [
    { text: "Reviewer: IEEE RA-L, ICRA 2027, RSS 2027, Expert Systems with Applications, Neurocomputing, IEEE Access, IET Computer Vision, Systems and Soft Computing" },
    { text: "Organizer, ICON Student Lunch seminar sessions, Purdue" },
    { text: "Co-Secretary, Industrial Engineering Graduate Student Organization (IEGSO), Purdue" },
    { text: "Member, GRAC committee, Purdue" }
  ]
};
