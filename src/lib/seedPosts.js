const SEED_AUTHOR_ID = '00000000-0000-4000-8000-000000000001'

function imageDataUrl(title, from, to) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${from}"/>
          <stop offset="100%" stop-color="${to}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#g)"/>
      <circle cx="960" cy="130" r="180" fill="rgba(255,255,255,0.18)"/>
      <circle cx="180" cy="560" r="220" fill="rgba(15,23,42,0.16)"/>
      <rect x="90" y="92" width="1020" height="491" rx="44" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.38)"/>
      <text x="120" y="290" fill="#ffffff" font-family="Arial, sans-serif" font-size="58" font-weight="800">${title}</text>
      <text x="122" y="362" fill="rgba(255,255,255,0.82)" font-family="Arial, sans-serif" font-size="28">AI and agentic systems briefing</text>
    </svg>
  `

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const seedPosts = [
  {
    slug: 'agentic-ai-workflows',
    title: 'Agentic AI Workflows: From Prompt to Process',
    colors: ['#0f766e', '#2563eb'],
    content: `
      <h2>Why workflows matter</h2>
      <p>Agentic AI is most useful when it turns a loose goal into a reliable process. Instead of asking one model for one answer, an agent can plan, call tools, inspect results, and adjust its next step.</p>
      <p>The real advantage is continuity. A good workflow remembers the objective, checks constraints, and breaks a large task into smaller actions that can be verified.</p>
      <h3>Practical pattern</h3>
      <p>Start with a planner, add a tool layer, and finish with a reviewer. This keeps the agent useful without letting it run beyond the boundaries of the task.</p>
    `,
  },
  {
    slug: 'ai-agents-for-research',
    title: 'How AI Agents Improve Research',
    colors: ['#7c3aed', '#0891b2'],
    content: `
      <h2>Research becomes iterative</h2>
      <p>Research agents can search, compare sources, extract claims, and build a structured brief. The best systems do not simply gather links; they organize evidence around the user's question.</p>
      <p>Agentic research is strongest when it cites sources, separates facts from assumptions, and highlights uncertainty.</p>
      <h3>Human role</h3>
      <p>The researcher still decides what matters. The agent speeds up discovery, but judgment remains the core skill.</p>
    `,
  },
  {
    slug: 'building-safe-ai-agents',
    title: 'Building Safer AI Agents',
    colors: ['#be123c', '#ea580c'],
    content: `
      <h2>Safety starts with scope</h2>
      <p>An agent should know what it is allowed to do, what it must confirm, and when it should stop. Clear permissions prevent helpful automation from becoming risky automation.</p>
      <p>Important safeguards include tool allowlists, audit logs, human approval for destructive actions, and tests for edge cases.</p>
      <h3>Design rule</h3>
      <p>Give agents enough power to help, but enough boundaries to stay predictable.</p>
    `,
  },
  {
    slug: 'multi-agent-systems',
    title: 'Multi-Agent Systems Explained',
    colors: ['#1d4ed8', '#0f172a'],
    content: `
      <h2>Many agents, one goal</h2>
      <p>A multi-agent system divides work between specialized roles. One agent might explore information, another might write code, and a third might review the final result.</p>
      <p>This structure can improve coverage, but it also creates coordination challenges. The system needs shared context, clear ownership, and conflict resolution.</p>
      <h3>Best use</h3>
      <p>Use multiple agents when subtasks are independent enough to run in parallel.</p>
    `,
  },
  {
    slug: 'ai-in-software-development',
    title: 'AI in Software Development',
    colors: ['#047857', '#65a30d'],
    content: `
      <h2>Beyond autocomplete</h2>
      <p>AI coding tools now help with planning, refactoring, testing, debugging, and documentation. Agentic coding systems can inspect a codebase, make edits, and run verification steps.</p>
      <p>The most productive teams use AI as a collaborator, not a replacement for engineering taste.</p>
      <h3>Good practice</h3>
      <p>Ask AI to explain risk, write focused tests, and keep changes small enough to review.</p>
    `,
  },
  {
    slug: 'memory-in-ai-agents',
    title: 'Why Memory Matters in AI Agents',
    colors: ['#9333ea', '#db2777'],
    content: `
      <h2>Memory creates continuity</h2>
      <p>Agents become more useful when they can remember preferences, project facts, and previous decisions. Memory lets the system avoid repeating discovery work.</p>
      <p>There are different kinds of memory: short-term task context, long-term user preferences, and structured knowledge stores.</p>
      <h3>Risk</h3>
      <p>Memory should be transparent and editable. Users need to know what the system remembers and why.</p>
    `,
  },
  {
    slug: 'tool-use-in-agentic-ai',
    title: 'Tool Use Is the Heart of Agentic AI',
    colors: ['#0369a1', '#14b8a6'],
    content: `
      <h2>Models need hands</h2>
      <p>A language model can reason over text, but tools let an agent act. Search, databases, file systems, calendars, browsers, and code runners turn reasoning into useful work.</p>
      <p>Reliable agents validate tool outputs and avoid assuming that a tool call succeeded without checking.</p>
      <h3>Implementation tip</h3>
      <p>Design tools with narrow inputs, predictable outputs, and clear error messages.</p>
    `,
  },
  {
    slug: 'ai-agents-for-business',
    title: 'AI Agents for Business Operations',
    colors: ['#334155', '#0d9488'],
    content: `
      <h2>Operational leverage</h2>
      <p>Business agents can draft reports, monitor queues, classify tickets, summarize meetings, and prepare customer follow-ups. They are especially useful for repetitive knowledge work.</p>
      <p>The best deployments begin with low-risk tasks and measurable outcomes.</p>
      <h3>Where to start</h3>
      <p>Pick one workflow with clear inputs, clear outputs, and frequent repetition.</p>
    `,
  },
  {
    slug: 'evaluating-ai-agents',
    title: 'How to Evaluate AI Agents',
    colors: ['#ca8a04', '#dc2626'],
    content: `
      <h2>Measure behavior, not vibes</h2>
      <p>Agent evaluation should test whether the system reaches the right result, follows instructions, uses tools correctly, and handles failure gracefully.</p>
      <p>Useful evaluation sets include normal tasks, tricky edge cases, security probes, and long-running scenarios.</p>
      <h3>Key metric</h3>
      <p>Track task success rate alongside cost, latency, and human correction rate.</p>
    `,
  },
  {
    slug: 'future-of-agentic-ai',
    title: 'The Future of Agentic AI',
    colors: ['#0f172a', '#4f46e5'],
    content: `
      <h2>Agents become infrastructure</h2>
      <p>Agentic AI is moving from demos into everyday software. Future systems will coordinate across apps, maintain project context, and handle multi-step work with less supervision.</p>
      <p>The biggest progress will come from better reliability, stronger evaluation, safer permissions, and more useful integrations.</p>
      <h3>Outlook</h3>
      <p>The future is not one giant agent. It is many focused agents working inside well-designed products.</p>
    `,
  },
]

export async function seedInitialPosts(sql) {
  await sql`
    INSERT INTO users (id, name, email, password_hash)
    VALUES (${SEED_AUTHOR_ID}, 'AI Editorial Team', 'ai-editorial@example.com', 'seed-account-disabled')
    ON CONFLICT (id) DO NOTHING
  `

  for (const post of seedPosts) {
    await sql`
      INSERT INTO posts (slug, title, content, featured_image, status, user_id)
      VALUES (
        ${post.slug},
        ${post.title},
        ${post.content},
        ${imageDataUrl(post.title, post.colors[0], post.colors[1])},
        'active',
        ${SEED_AUTHOR_ID}
      )
      ON CONFLICT (slug) DO NOTHING
    `
  }
}
