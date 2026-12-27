import { spawn } from 'node:child_process';
import { mkdir, writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPdf = path.join(root, 'public', 'Krzysztof-Borowiecki-CV.pdf');
const tempHtml = path.join(root, 'scripts', '.cv-render.html');
const chrome = process.env.CHROME_PATH ?? '/usr/bin/google-chrome-stable';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Krzysztof Borowiecki CV</title>
  <style>
    @page { size: A4; margin: 11mm 12mm 12mm 12mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      color: #1a1612;
      background: #fff;
      font-family: "Liberation Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-size: 9.4pt;
      line-height: 1.38;
    }
    a { color: #6e430c; text-decoration: none; }
    h1 {
      margin: 0 0 0.12rem;
      font-size: 20pt;
      letter-spacing: -0.03em;
      line-height: 1.1;
    }
    .role {
      margin: 0 0 0.1rem;
      font-size: 10.4pt;
      font-weight: 600;
    }
    .meta {
      margin: 0;
      color: #3d3830;
      font-size: 9pt;
    }
    .links {
      margin: 0.28rem 0 0;
      font-size: 8.6pt;
    }
    h2 {
      margin: 0.72rem 0 0.28rem;
      padding-bottom: 0.12rem;
      font-size: 9.2pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #6e430c;
      border-bottom: 1px solid #c9b79a;
      break-after: avoid;
    }
    p { margin: 0 0 0.38rem; }
    .job {
      margin: 0 0 0.42rem;
      break-inside: avoid;
    }
    .job-group {
      break-inside: avoid;
    }
    .job h3 {
      margin: 0 0 0.08rem;
      font-size: 10pt;
      font-weight: 700;
    }
    ul {
      margin: 0.08rem 0 0;
      padding-left: 1.05rem;
    }
    li { margin: 0 0 0.08rem; }
    .skills {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.12rem 1.1rem;
    }
    .skills p {
      margin: 0;
      break-inside: avoid;
    }
    .skills strong { font-weight: 700; }
    .edu, .langs {
      margin: 0;
      padding-left: 1.05rem;
    }
    header { margin-bottom: 0.15rem; }
  </style>
</head>
<body>
  <header>
    <h1>KRZYSZTOF BOROWIECKI</h1>
    <p class="role">Senior Full-Stack Engineer (Java, Spring Boot, React, TypeScript) with blockchain</p>
    <p class="meta">Independent B2B engineer, ChriserusSoftware</p>
    <p class="meta">Wrocław, Poland</p>
    <p class="links">
      Portfolio: <a href="https://chriserus.com">chriserus.com</a>
      | LinkedIn: <a href="https://www.linkedin.com/in/krzysztof-borowiecki/">linkedin.com/in/krzysztof-borowiecki</a>
      | GitHub: <a href="https://github.com/Chriserus">github.com/Chriserus</a>
      | X: <a href="https://x.com/Chriserus">x.com/Chriserus</a>
    </p>
  </header>

  <h2>Profile</h2>
  <p>Senior Full-Stack Engineer with 8+ years of commercial experience building enterprise backends and web applications with Java, Spring Boot, React and TypeScript, plus smart contracts and Web3 tooling. Works independently on a B2B basis through ChriserusSoftware. Experienced in microservices architecture, technical leadership, mentoring and code review, working with international teams. Uses AI-assisted engineering workflows and coding agents across development and code review.</p>

  <h2>Selected finished work</h2>

  <section class="job">
    <h3>1. Enterprise Java and Spring Boot platforms (anonymized)</h3>
    <ul>
      <li>Full-stack developer on web applications with a microservices architecture: backend mainly in Java with Spring, Spring Boot, Spring Data and Hibernate, frontend in Vue.js and TypeScript.</li>
      <li>Built features for a web application delivered for a large client in the logistics sector, working in an international team with colleagues in Germany and Estonia and cooperating daily with key stakeholders from Germany.</li>
      <li>Took part in technical interviews as a technical expert, occasionally substituted for the team leader, introduced new colleagues to the project, and acted as an internal projects counselor.</li>
      <li>Started out developing and maintaining a hot desk reservation web application used by customers in Germany and Poland, with Java, MySQL and JSF interfaces.</li>
      <li>Worked in Agile Kanban with Jira.</li>
      <li>Technologies: Java, Spring Framework, Spring Boot, Spring Data, Hibernate, Vue.js, TypeScript, Oracle SQL, MySQL, RabbitMQ, Liquibase, Maven, Git, JUnit, Mockito, Jenkins, Docker, JSF</li>
    </ul>
  </section>

  <section class="job">
    <h3>2. Incident and crisis management product (anonymized)</h3>
    <ul>
      <li>Built and extended a public safety incident and crisis management product, including modules such as customizable forms and mobile event management, using React, Java and Spring Boot.</li>
      <li>Took part in software design and architecture decisions for microservices and web applications, and implemented and maintained new features.</li>
      <li>Technologies: Java, React, TypeScript, Spring Boot</li>
    </ul>
  </section>

  <section class="job">
    <h3>3. Blockchain and dApps</h3>
    <ul>
      <li>Architected and developed full-stack blockchain solutions integrating frontend, backend and Solidity smart contracts, using TypeScript, React, AWS and REST.</li>
      <li>Provided technical leadership and mentorship, and kept code quality high through active reviews.</li>
      <li>Drove projects from concept to implementation across all application layers.</li>
    </ul>
  </section>

  <section class="job">
    <h3>4. Riveted Technology: Tech Lead, then Fullstack Blockchain Developer</h3>
    <ul>
      <li>As Tech Lead, led development of a large play to earn Web3 game on Binance Smart Chain.</li>
      <li>Onboarded and mentored new colleagues, reviewed and supervised open-source contributors' work, and enforced coding standards through code reviews.</li>
      <li>Worked with stakeholders to translate requirements into technical specifications, and acted as a technical liaison between teams.</li>
      <li>As Fullstack Blockchain Developer, created and maintained smart contract features and built full-stack features that communicated with smart contracts and backend services.</li>
      <li>Started and developed new projects from scratch, and proposed feature ideas that were later built.</li>
      <li>Technologies: Solidity, OpenZeppelin, Truffle, Node.js, React, Angular, Vue.js</li>
    </ul>
  </section>

  <section class="job">
    <h3>5. Chain4Travel: Fullstack Blockchain Developer</h3>
    <ul>
      <li>Developed on a blockchain for the travel industry.</li>
      <li>Created frontend libraries for use with the Camino chain.</li>
      <li>Added new features to and maintained Camino Wallet, and guided colleagues across the applications.</li>
      <li>Technologies: Solidity, OpenZeppelin, Truffle, Node.js, React, Vue.js, Go</li>
    </ul>
  </section>

  <div class="job-group">
  <section class="job">
    <h3>6. CryptoBlades</h3>
    <ul>
      <li>Open-source contributions to CryptoBlades (merged pull requests).</li>
    </ul>
  </section>

  <section class="job">
    <h3>7. Self-hosted smart-home platform (personal project)</h3>
    <ul>
      <li>Home Assistant core with Frigate NVR object detection, ESPHome devices, a Proxmox virtualisation host, a segmented UniFi network, Zigbee and Shelly devices, external uptime monitoring through a Cloudflare Worker, e-ink dashboards, and AI agents assisting with operations.</li>
    </ul>
  </section>
  </div>

  <h2>Skills</h2>
  <div class="skills">
    <p><strong>Backend:</strong> Java, Spring, Spring Boot, Spring Data, Hibernate, microservices, REST, RabbitMQ, JUnit, Mockito</p>
    <p><strong>Frontend:</strong> React, TypeScript, Vue.js, Angular, Ionic, Tailwind, HTML, CSS, Jest, JSF</p>
    <p><strong>Databases:</strong> PostgreSQL, MySQL, Oracle, Elasticsearch, Liquibase</p>
    <p><strong>Web3:</strong> Solidity, EVM-compatible smart contracts deployed to multiple chains (for example Avalanche, Binance Smart Chain, Heco Chain), OpenZeppelin, Truffle</p>
    <p><strong>Cloud and DevOps:</strong> AWS (certified), Docker, Jenkins, Maven, Gradle; basic knowledge of Azure and Google Cloud</p>
    <p><strong>Tools:</strong> Git, SVN, Jira, OpenAPI, SonarQube</p>
    <p><strong>Testing:</strong> JUnit, Mockito, Jest, Selenium, Cucumber</p>
    <p><strong>Practices:</strong> Agile, Scrum, Kanban, clean code, design patterns, Domain Driven Design, tech lead and mentoring</p>
    <p><strong>AI and tooling:</strong> AI-assisted development, coding agents, MCP integrations, LLM workflow automation</p>
  </div>

  <h2>Education and certification</h2>
  <ul class="edu">
    <li>AWS Certified Developer, Associate (2021)</li>
    <li>Domain Driven Design (Bottega, 2019)</li>
    <li>BSc Eng. in Electronics, Wrocław University of Science and Technology</li>
    <li>Studied Applied Computer Science (master's programme), Warsaw University of Technology</li>
  </ul>

  <h2>Languages</h2>
  <ul class="langs">
    <li>Polish: native</li>
    <li>English: C1</li>
    <li>German: B1</li>
  </ul>
</body>
</html>
`;

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit' });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} exited with code ${code}`));
    });
  });
}

await mkdir(path.dirname(outPdf), { recursive: true });
await writeFile(tempHtml, html, 'utf8');

try {
  await run(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outPdf}`,
    `file://${tempHtml}`,
  ]);
} finally {
  await unlink(tempHtml).catch(() => {});
}

console.log('wrote', outPdf);
