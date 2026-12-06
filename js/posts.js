/* All blog posts live here as data.
   To add a post: copy one object, change the id, and it shows up
   on the Posts page automatically. Content is plain HTML. */
const POSTS = [
  {
    id: "year-1",
    group: "year",
    order: 1,
    title: "1st Year: Starting From Zero",
    date: "2023-06-15",
    summary: "Hello World, first bugs, and learning that programming is mostly patience.",
    content: `
      <p>My first year at AISAT College - Dasmariñas felt like learning a new language. I wrote my first "Hello, World!" and honestly felt like a hacker. Then I hit my first missing semicolon and realized how humbling code can be.</p>
      <h2>Subjects</h2>
      <ul>
        <li>Introduction to Computing / Programming Fundamentals</li>
        <li>[Add your other 1st year subjects here]</li>
      </ul>
      <h2>Projects</h2>
      <p>[Describe a small project, for example a calculator or a simple console program.]</p>
      <h2>Challenges</h2>
      <p>Understanding logic was harder than typing syntax. Loops and conditions took many tries before they clicked.</p>
      <blockquote>Lesson: you don't need to be fast, you need to keep going.</blockquote>
      <h2>Lessons learned</h2>
      <ul>
        <li>Read the error message first, panic later.</li>
        <li>Practice a little every day.</li>
        <li>Asking classmates for help is a strength.</li>
      </ul>`
  },
  {
    id: "year-2",
    group: "year",
    order: 2,
    title: "2nd Year: Data, Logic, and Databases",
    date: "2024-06-10",
    summary: "Data structures, databases, and my first real web pages.",
    content: `
      <p>Second year is where things got real. Programs became bigger, and I had to think about structure instead of just making things run.</p>
      <h2>Subjects</h2>
      <ul>
        <li>Data Structures and Algorithms</li>
        <li>Database Management / SQL</li>
        <li>Web Development (HTML, CSS, JavaScript)</li>
        <li>[Add or change subjects]</li>
      </ul>
      <h2>Projects</h2>
      <p>I built my first multi-page website and connected a simple database. Seeing my own page load data felt amazing.</p>
      <h2>Challenges</h2>
      <p>SQL joins and recursion confused me for weeks. Drawing the tables on paper finally helped.</p>
      <blockquote>Lesson: if you can't explain it simply, draw it.</blockquote>
      <h2>Lessons learned</h2>
      <ul>
        <li>Good structure saves time later.</li>
        <li>Diagrams help before coding.</li>
        <li>Teamwork starts to matter in group projects.</li>
      </ul>`
  },
  {
    id: "year-3",
    group: "year",
    order: 3,
    title: "3rd Year: Teams, Frameworks, and Thesis Prep",
    date: "2025-06-12",
    summary: "Software engineering, frameworks, and starting our thesis.",
    content: `
      <p>Third year introduced real software engineering: requirements, design, testing, and working in a team. We also started shaping our thesis topic.</p>
      <h2>Subjects</h2>
      <ul>
        <li>Software Engineering</li>
        <li>Web frameworks [add the ones you used]</li>
        <li>Research / Thesis writing</li>
        <li>[Add or change subjects]</li>
      </ul>
      <h2>Projects</h2>
      <p>[Describe your group project or thesis topic here, and any framework you tried.] I learned how a real app is organized into pages, logic, and a database.</p>
      <h2>Challenges</h2>
      <p>Writing the Review of Related Literature was new for me. Finding good sources and putting them into my own words took a lot of time.</p>
      <blockquote>Lesson: a good plan makes the code easier to write.</blockquote>
      <h2>Lessons learned</h2>
      <ul>
        <li>Use Git so the team never overwrites each other's work.</li>
        <li>Frameworks help, but you still need the basics.</li>
        <li>Research is a skill you build.</li>
      </ul>`
  },
  {
    id: "year-4",
    group: "year",
    order: 4,
    title: "4th Year: Thesis, Deadlines, and OJT",
    date: "2026-06-20",
    summary: "Building the thesis system and getting ready for the real world.",
    content: `
      <p>Fourth year is the biggest test of everything I learned. The thesis, the OJT, and the final requirements all arrived at the same time.</p>
      <h2>Subjects</h2>
      <ul>
        <li>Thesis / Capstone</li>
        <li>Software Engineering 101 (this blog is its final project!)</li>
        <li>[Add or change subjects]</li>
      </ul>
      <h2>Projects</h2>
      <p>[Describe your thesis or capstone system: what it does, who it is for, and the tools you used.]</p>
      <h2>Challenges</h2>
      <p>Balancing school, OJT hours, and personal life was tiring. Time management became a real skill, not just a slogan.</p>
      <blockquote>Lesson: done is better than perfect, but working is better than done.</blockquote>
      <h2>Lessons learned</h2>
      <ul>
        <li>Plan backwards from the deadline.</li>
        <li>Rest is part of the schedule.</li>
        <li>[Add your own lesson here.]</li>
      </ul>`
  },
  {
    id: "ojt-1",
    group: "ojt",
    order: 5,
    title: "OJT Week 1: First Day in a Real Workplace",
    date: "2026-09-01",
    summary: "Orientation, nerves, and the 500-hour goal.",
    content: `
      <p>My OJT requires 500 hours, which sounded huge on day one. I arrived nervous, met the team, and learned the office rules, my schedule, and what my tasks would be.</p>
      <h2>What I did</h2>
      <ul>
        <li>Orientation and meeting my supervisor</li>
        <li>Setting up my workspace and tools</li>
        <li>[Add your real first tasks]</li>
      </ul>
      <h2>What I learned</h2>
      <p>The workplace is different from the classroom: deadlines come from real people who use what you build.</p>
      <blockquote>Lesson: ask questions early. Nobody expects an intern to know everything.</blockquote>`
  },
  {
    id: "ojt-2",
    group: "ojt",
    order: 6,
    title: "OJT Mid-Way: Building Real Features",
    date: "2026-10-20",
    summary: "Working on a real system during OJT.",
    content: `
      <p>[Describe the main system or project you worked on during OJT.]</p>
      <h2>What I did</h2>
      <ul>
        <li>[Add a real task you completed]</li>
        <li>[Add another task]</li>
        <li>[Add another task]</li>
      </ul>
      <h2>Challenges</h2>
      <p>[Describe a real challenge you faced and how you solved it.]</p>
      <blockquote>Lesson: [add your own lesson].</blockquote>`
  },
  {
    id: "ojt-3",
    group: "ojt",
    order: 7,
    title: "OJT Challenges: Deadlines, Docs, and Teamwork",
    date: "2026-11-10",
    summary: "Writing manuals, handling feedback, and finishing the hours.",
    content: `
      <p>Near the end of OJT, the work was not only coding. [Describe other work you did, such as documentation, testing, or fixing bugs.]</p>
      <h2>What I did</h2>
      <ul>
        <li>[Add a real task]</li>
        <li>Fixed issues after feedback from my supervisor</li>
        <li>Kept track of my hours toward the 500-hour requirement</li>
      </ul>
      <h2>What I learned</h2>
      <p>Clear documentation is part of good software. Feedback is not an attack, it is free coaching.</p>
      <blockquote>Lesson: code that nobody can use is unfinished.</blockquote>`
  },
  {
    id: "reflection",
    group: "reflection",
    order: 8,
    title: "Final Reflection: From Hello World to Real World",
    date: "2026-12-05",
    summary: "What four years and 500 hours taught me.",
    content: `
      <p>When I started, I could barely make a program print my name. Now I can plan, build, test, and explain a full web system. The biggest change is not in my code, it is in how I think.</p>
      <h2>What I am proud of</h2>
      <ul>
        <li>[Add something you are proud of]</li>
        <li>Completing my OJT hours</li>
        <li>Building real websites and systems</li>
      </ul>
      <h2>What I would tell my 1st year self</h2>
      <p>Don't compare your chapter 1 to someone else's chapter 10. Learn the basics well, use Git from the start, and write things down.</p>
      <h2>What's next</h2>
      <p>I want to keep growing as a developer: more projects, better code, and always learning. Thank you for reading my journey.</p>
      <blockquote>The journey isn't over. It just got a better commit history.</blockquote>`
  }
];

const GROUP_LABEL = { year: "School Year", ojt: "OJT", reflection: "Reflection" };
