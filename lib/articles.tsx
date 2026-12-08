export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  featured?: boolean;
  tag: string;
  iconName: string; // string so it can be passed between files safely
  relatedSlugs: string[];
  content: React.ReactNode;
};

export const ARTICLES: Article[] = [
  {
    slug: "optimize-cv-for-ats",
    title: "How to Optimize Your CV to Pass Company ATS Systems",
    excerpt:
      "Most large companies now use Applicant Tracking Systems (ATS) to automatically filter CVs. Learn how to format and structure your CV so it doesn't get eliminated in the first stage.",
    category: "CV Tips",
    readTime: "7 min",
    date: "May 10, 2025",
    featured: true,
    tag: "ATS",
    iconName: "Target",
    relatedSlugs: [
      "common-cv-mistakes",
      "fresh-graduate-cv-guide",
      "read-job-descriptions",
    ],
    content: (
      <div className="prose-custom">
        <p>More than <strong>75% of CVs</strong> are never read by a human. Before it reaches a recruiter’s desk, your CV has to pass one crucial first filter: the Applicant Tracking System, or ATS.</p>
        <h2>What Is an ATS?</h2>
        <p>An ATS is software companies use to receive, sort, and filter job applications automatically. It looks for specific keywords, evaluates the document structure, and scores each CV before passing it to the HR team.</p>
        <p>Large companies such as banks, unicorn startups, and state-owned enterprises almost all use an ATS. That means no matter how good your experience is, if your CV format is wrong, you will never get called.</p>
        <h2>Why CVs Fail the ATS</h2>
        <ul>
          <li>Using tables, double columns, or complex graphic layouts</li>
          <li>Saving the CV in the wrong format (JPEG, PNG, or design files)</li>
          <li>Not including keywords from the job description</li>
          <li>Using non-standard abbreviations without explanation</li>
          <li>Putting important information in the header or footer</li>
        </ul>
        <h2>5 Steps to Optimize Your CV for the ATS</h2>
        <h3>1. Use a Clean, Linear Format</h3>
        <p>An ATS reads a CV from top to bottom, left to right — just like a person reads plain text. Avoid two-column layouts because an ATS often reads the left and right columns in random order, which scrambles the information.</p>
        <p>Use a simple single-column format. Save it as <strong>.PDF</strong> (unless the job posting asks for another format) or <strong>.DOCX</strong>.</p>
        <h3>2. Match Keywords from the Job Description</h3>
        <p>Read the job description carefully and identify keywords that repeat or are emphasized. Work those keywords naturally into your experience, skills, and profile summary.</p>
        <p>Example: if the job description mentions “React.js”, “REST API”, and “agile methodology”, make sure all three phrases appear in your CV in a relevant context.</p>
        <h3>3. Use Standard Section Headings</h3>
        <p>An ATS recognizes standard section headings such as <em>Work Experience, Education, Skills, Certifications</em>. Avoid creative headings like “My Career Journey” or “What I Can Do” — the ATS will not recognize them.</p>
        <h3>4. Write Achievements with Numbers</h3>
        <p>An ATS gives more weight to CVs that list measurable achievements. Turn generic descriptions into concrete statements:</p>
        <ul>
          <li>❌ “Responsible for sales”</li>
          <li>✅ “Increased sales by 32% in 3 months through an upselling strategy”</li>
        </ul>
        <h3>5. Fill In Your Contact Information Completely</h3>
        <p>Make sure your name, email, phone number, and city are clearly shown at the top of the CV — not in the document header or footer, because an ATS often skips content in those areas.</p>
        <h2>Check Your CV’s ATS Score Now</h2>
        <p>Instead of guessing whether your CV is ATS-friendly, you can check it right away with RecruitAI’s CV analysis feature. Our system evaluates your CV and gives you an ATS Score along with specific recommendations for each section.</p>
      </div>
    ),
  },
  {
    slug: "most-in-demand-skills-2025",
    title: "10 Most In-Demand Skills at Tech Companies in 2025",
    excerpt:
      "The tech landscape is changing fast. From AI/ML to cloud computing — here's the list of skills you need to compete in this year's tech job market.",
    category: "Industry Trends",
    readTime: "6 min",
    date: "May 8, 2025",
    featured: true,
    tag: "Career",
    iconName: "TrendingUp",
    relatedSlugs: [
      "optimize-cv-for-ats",
      "linkedin-personal-branding",
      "read-job-descriptions",
    ],
    content: (
      <div className="prose-custom">
        <p>The tech job market in Indonesia is moving fast. Companies no longer look only for programmers — they look for people who can collaborate with AI, understand data, and adapt to rapid change.</p>
        <h2>Why Does the Skills List Keep Changing?</h2>
        <p>The rise of generative AI tools, the growth of cloud infrastructure, and the increasing need for cybersecurity have significantly shifted hiring priorities over the past 12 months.</p>
        <h2>The Top 10 Most In-Demand Skills in 2025</h2>
        <h3>1. Prompt Engineering & AI Literacy</h3>
        <p>The ability to work effectively with AI models (ChatGPT, Claude, Gemini) and integrate them into daily workflows has become a nearly universal requirement.</p>
        <h3>2. Cloud Computing (AWS / GCP / Azure)</h3>
        <p>Infrastructure migration to the cloud continues. An AWS Solutions Architect or Google Cloud Professional certification is a strong differentiator among candidates.</p>
        <h3>3. Data Analytics & SQL</h3>
        <p>The ability to read and analyze data is a requirement in almost every role — not just for data analysts.</p>
        <h3>4. Machine Learning Engineering</h3>
        <p>It is not enough to know the theory; you need to be able to deploy ML models to production. PyTorch, TensorFlow, and MLOps pipelines are highly sought-after skills.</p>
        <h3>5. React / Next.js (Frontend)</h3>
        <p>These JavaScript frameworks still dominate frontend developer roles. The combination of React + TypeScript + state management is the standard stack requested in almost every frontend job description.</p>
        <h3>6. Cybersecurity Fundamentals</h3>
        <p>A rising number of security incidents means companies actively look for candidates who understand the OWASP Top 10 and security-first development practices.</p>
        <h3>7. DevOps & CI/CD</h3>
        <p>Docker, Kubernetes, GitHub Actions — the ability to build and manage deployment pipelines is a big plus.</p>
        <h3>8. UI/UX Design & Figma</h3>
        <p>As digital products multiply, demand keeps growing for designers who can work quickly in Figma.</p>
        <h3>9. Product Management</h3>
        <p>The combination of technical literacy, business acumen, and communication skills makes product manager one of the roles in highest demand.</p>
        <h3>10. Communication & Stakeholder Management</h3>
        <p>This soft skill is often underestimated, but recruiter surveys consistently show that strong communication sets apart the candidates who get promoted.</p>
        <h2>Next Steps</h2>
        <p>Upload your CV and see which skills our AI system has already detected. You can also go straight to the jobs that best match your current skill profile.</p>
      </div>
    ),
  },
  {
    slug: "fresh-graduate-cv-guide",
    title: "The Complete CV Guide for Fresh Graduates",
    excerpt:
      "No work experience but want a strong CV? Here are the strategies fresh graduates use to catch recruiters' attention and pass the initial screening.",
    category: "CV Tips",
    readTime: "8 min",
    date: "May 5, 2025",
    tag: "Fresh Graduate",
    iconName: "FileText",
    relatedSlugs: [
      "optimize-cv-for-ats",
      "common-cv-mistakes",
      "interview-preparation-strategies",
    ],
    content: (
      <div className="prose-custom">
        <p>Being a fresh graduate does not mean your CV has to be empty or weak. A good recruiter knows how to read potential — your job is to present that potential the right way.</p>
        <h2>The Mindset to Change</h2>
        <p>Many fresh graduates get stuck in the mindset of “I have no experience”. In fact, you have: university projects, organizations, internships, freelance work, competitions, research, and more.</p>
        <h2>An Effective Fresh Graduate CV Structure</h2>
        <h3>1. A Strong Professional Summary</h3>
        <p>Write 3–4 sentences that summarize who you are, your main skills, and what you are looking for. Avoid clichés like “I am a hard-working person who is willing to learn”.</p>
        <p>A stronger example: <em>“Computer Science fresh graduate with 6 months of backend developer internship experience and a portfolio of 3 web applications built with Node.js and React.”</em></p>
        <h3>2. Projects in Place of Experience</h3>
        <p>Create a prominent “Projects” section. For each project, write: the project name, the technologies used, your contribution, and the result. Include a GitHub or demo link if possible.</p>
        <h3>3. Organizational Experience with Context</h3>
        <p>Don’t just write the job title. Add context: how many members you coordinated, which events you managed, and what impact you made.</p>
        <h3>4. An Honest Skills Section</h3>
        <p>Separate hard skills from soft skills. Don’t overdo it — if you list “Expert Python” but cannot answer basic questions in an interview, that becomes a big problem.</p>
        <h3>5. Education with Relevant Details</h3>
        <p>Besides your university and major, add your GPA (if above 3.2), relevant courses, academic awards, or research related to the position you are applying for.</p>
        <h2>Mistakes Fresh Graduates Often Make</h2>
        <ul>
          <li>Listing elementary, junior high, and high school experience that is not relevant</li>
          <li>An unprofessional photo or no photo at all</li>
          <li>A CV of more than 2 pages with minimal experience</li>
          <li>Not tailoring the CV to each position you apply for</li>
        </ul>
        <h2>One Last Tip</h2>
        <p>Before you submit, analyze your CV with RecruitAI first. You will know exactly which parts need strengthening and whether your CV is ATS-friendly enough.</p>
      </div>
    ),
  },
  {
    slug: "common-cv-mistakes",
    title: "7 Fatal CV Mistakes Candidates Often Make",
    excerpt:
      "Recruiters spend only 7 seconds reading a single CV. Make sure yours doesn't make these mistakes that will send you straight to the rejection pile.",
    category: "CV Tips",
    readTime: "5 min",
    date: "May 2, 2025",
    tag: "CV",
    iconName: "Brain",
    relatedSlugs: [
      "optimize-cv-for-ats",
      "fresh-graduate-cv-guide",
      "write-professional-summary",
    ],
    content: (
      <div className="prose-custom">
        <p>The average recruiter spends <strong>7 seconds</strong> on the initial decision of whether a CV is worth continuing with.</p>
        <h2>7 Mistakes That Immediately Ruin the First Impression</h2>
        <h3>1. An Unprofessional Photo</h3>
        <p>Selfies, cropped vacation photos, or photos with a non-serious expression dramatically lower the credibility of a CV. Use a formal photo with a neutral background.</p>
        <h3>2. A Generic Objective Statement</h3>
        <p>“I want to join a good company to develop my career” — a sentence like this adds no value. Replace it with a specific professional summary.</p>
        <h3>3. Job Descriptions Without Achievements</h3>
        <p>Writing “responsible for managing social media” only describes a duty. Change it to: “Managed 4 social media platforms and increased the average engagement rate by 45% in 6 months.”</p>
        <h3>4. Typos and Grammar Mistakes</h3>
        <p>Spelling errors send a strong signal: careless and not serious. Re-read your CV at least twice and ask someone else to read it before sending.</p>
        <h3>5. Inconsistent Formatting</h3>
        <p>Different fonts, uneven sizes, misaligned bullet points — all of this makes a CV look messy.</p>
        <h3>6. Too Long or Too Short</h3>
        <p>For candidates with less than 5 years of experience, the ideal CV is 1–2 pages.</p>
        <h3>7. Not Tailored to the Position</h3>
        <p>Sending the exact same CV to every company is the biggest mistake. Every position has different needs.</p>
        <h2>A Quick Way to Check Your CV</h2>
        <p>Analyze your CV on RecruitAI and get specific feedback for every part of your document.</p>
      </div>
    ),
  },
  {
    slug: "write-professional-summary",
    title: "How to Write a Professional Summary That Grabs Recruiters' Attention",
    excerpt:
      "The professional summary is the first impression on your CV — 3–5 sentences that determine whether a recruiter keeps reading or skips past it. Learn the formula here.",
    category: "CV Tips",
    readTime: "6 min",
    date: "Apr 28, 2025",
    tag: "CV",
    iconName: "FileText",
    relatedSlugs: [
      "common-cv-mistakes",
      "fresh-graduate-cv-guide",
      "optimize-cv-for-ats",
    ],
    content: (
      <div className="prose-custom">
        <p>A professional summary is the first 3–5 sentences a recruiter reads on your CV. It is your written “elevator pitch” — your chance to convince them within 10 seconds.</p>
        <h2>Why Does a Professional Summary Matter?</h2>
        <p>Recruiters read dozens to hundreds of CVs a day. A strong summary helps them understand who you are immediately, without hunting for information across the whole document.</p>
        <h2>An Effective Professional Summary Formula</h2>
        <ul>
          <li><strong>Sentence 1:</strong> Who you are (title, years of experience, specialization)</li>
          <li><strong>Sentence 2:</strong> Your most relevant achievement or core skill</li>
          <li><strong>Sentence 3:</strong> What you are looking for or the value you want to bring</li>
        </ul>
        <h2>A Side-by-Side Comparison</h2>
        <h3>❌ The Generic Version (Avoid):</h3>
        <p><em>“I am a dedicated, hard-working individual who can work both in a team and independently.”</em></p>
        <h3>✅ The Strong Version:</h3>
        <p><em>“Backend developer with 3 years of experience building REST APIs and microservices with Node.js and PostgreSQL. Contributed to systems serving 500K+ active users at a fintech startup.”</em></p>
        <h2>Extra Tips</h2>
        <ul>
          <li>Tailor the summary to each position you apply for</li>
          <li>Use keywords from the job description naturally</li>
          <li>Avoid clichés: “passionate”, “team player” without concrete proof</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "interview-preparation-strategies",
    title: "Proven Job Interview Preparation Strategies That Work",
    excerpt:
      "Passing the CV screening is only half the journey. Learn how to prepare for interviews, from researching the company to confidently answering trick questions.",
    category: "Career",
    readTime: "9 min",
    date: "Apr 25, 2025",
    tag: "Interview",
    iconName: "Zap",
    relatedSlugs: [
      "fresh-graduate-cv-guide",
      "optimize-cv-for-ats",
      "linkedin-personal-branding",
    ],
    content: (
      <div className="prose-custom">
        <p>Getting an interview invitation is a big achievement. But without proper preparation, even qualified candidates can fail at this stage.</p>
        <h2>Before the Interview: Research You Cannot Skip</h2>
        <h3>1. Study the Company in Depth</h3>
        <p>Read the company website, annual reports (for public companies), recent news, and reviews on Glassdoor or LinkedIn. Understand their products or services and the industry challenges they face.</p>
        <h3>2. Understand the Job Description Inside Out</h3>
        <p>Identify the 5 main responsibilities and the 5 most emphasized qualifications. Prepare concrete examples from your relevant experience.</p>
        <h3>3. Research the Interviewer</h3>
        <p>If you know who will interview you, check their LinkedIn. This helps you build a more natural connection.</p>
        <h2>The STAR Method for Behavioral Questions</h2>
        <ul>
          <li><strong>S</strong>ituation — the context of the situation</li>
          <li><strong>T</strong>ask — what your responsibility was</li>
          <li><strong>A</strong>ction — the concrete action you took</li>
          <li><strong>R</strong>esult — the measurable outcome</li>
        </ul>
        <h2>Trick Questions and How to Answer Them</h2>
        <h3>“What is your biggest weakness?”</h3>
        <p>Choose a real weakness that is not critical for the position, and always include the concrete steps you are taking to improve it.</p>
        <h3>“Why did you leave your previous job?”</h3>
        <p>Always frame it positively — focus on what you are looking for rather than what you are avoiding from your old workplace.</p>
        <h2>Questions You Should Ask Back</h2>
        <p>Prepare 3–5 meaningful questions about: team culture, expectations for the first 90 days, the biggest challenge of this role, or career development opportunities.</p>
      </div>
    ),
  },
  {
    slug: "read-job-descriptions",
    title: "How to Read a Job Description and Tailor Your CV",
    excerpt:
      "Sending the same CV to every job is a big mistake. Learn how to carefully read job descriptions and customize your CV for each position you apply to.",
    category: "CV Tips",
    readTime: "7 min",
    date: "Apr 20, 2025",
    tag: "CV",
    iconName: "BookOpen",
    relatedSlugs: [
      "optimize-cv-for-ats",
      "common-cv-mistakes",
      "write-professional-summary",
    ],
    content: (
      <div className="prose-custom">
        <p>A job description is not just a list of tasks — it is a blueprint for the perfect CV. Every word the company chooses in the JD is a clue about what they are looking for.</p>
        <h2>How to Read a JD Strategically</h2>
        <h3>Layer 1: Identify Hard Skill Keywords</h3>
        <p>Scan the entire JD and mark every technology, tool, programming language, certification, or methodology mentioned. These are the keywords an ATS looks for.</p>
        <h3>Layer 2: Find the Hidden Priorities</h3>
        <p>Pay attention to order and frequency. The skill mentioned first or most often is usually the most important one.</p>
        <h3>Layer 3: Read Between the Lines for Soft Skills</h3>
        <p>Phrases like “fast-paced environment” or “cross-functional team” are code for particular skills. Prepare examples from your experience.</p>
        <h2>A CV Tailoring Template per Position</h2>
        <ul>
          <li>Adjust the professional summary to the language of the JD</li>
          <li>Order your skills by relevance to the position</li>
          <li>Choose the most relevant experience bullet points (don’t include all of them)</li>
          <li>Make sure the main keywords from the JD appear in your CV</li>
        </ul>
        <h2>How Long Does It Take?</h2>
        <p>Tailoring your CV for one position should take 15–30 minutes, not hours.</p>
      </div>
    ),
  },
  {
    slug: "linkedin-personal-branding",
    title:
      "Building Your Personal Brand on LinkedIn for a Better Career",
    excerpt:
      "LinkedIn is more than an online CV — it's a platform where recruiters actively search for candidates. Learn how to optimize your profile and build a meaningful network.",
    category: "Career",
    readTime: "8 min",
    date: "Apr 15, 2025",
    tag: "LinkedIn",
    iconName: "TrendingUp",
    relatedSlugs: [
      "most-in-demand-skills-2025",
      "interview-preparation-strategies",
      "write-professional-summary",
    ],
    content: (
      <div className="prose-custom">
        <p>More than <strong>87% of recruiters</strong> use LinkedIn to find candidates. That means a strong LinkedIn profile can make recruiters come to you — not the other way around.</p>
        <h2>LinkedIn Profile Elements You Must Optimize</h2>
        <h3>1. Profile Photo and Banner</h3>
        <p>A professional profile photo increases profile views by up to 21x. Use a photo with good lighting, a neutral background, and a professional expression.</p>
        <h3>2. A Headline That Goes Beyond Your Job Title</h3>
        <p>Don’t just write “Software Engineer at Tokopedia”. Use a headline that explains your value specifically.</p>
        <h3>3. The About Section as a Story</h3>
        <p>The About section is not a place to copy-paste your CV. Write in a conversational style that explains your professional journey.</p>
        <h3>4. Experience with Measurable Achievements</h3>
        <p>Just like on a CV, write concrete achievements with numbers. LinkedIn gives you more room to tell the story in detail.</p>
        <h3>5. Skills and Endorsements</h3>
        <p>Add relevant skills and ask colleagues or managers to endorse you.</p>
        <h2>Content Strategy to Build Visibility</h2>
        <p>Post content 2–3 times a week about industry insights, new learnings, or projects you are working on.</p>
        <h2>Meaningful Networking</h2>
        <p>When sending a connection request, always include a personal message explaining why you want to connect.</p>
      </div>
    ),
  },
];

export const ARTICLE_MAP: Record<string, Article> = Object.fromEntries(
  ARTICLES.map((a) => [a.slug, a]),
);
