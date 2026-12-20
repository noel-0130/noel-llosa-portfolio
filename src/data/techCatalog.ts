export type TechItem = {
  id: string;
  name: string;
  icon: string;
  url?: string;
  note?: string;
};

const icon = (file: string) => new URL(`../assets/tech/${file}`, import.meta.url).href;

export const TECH = {
  ruby: { id: 'ruby', name: 'Ruby', icon: icon('ruby.svg'), url: 'https://www.ruby-lang.org/en/' },
  javascript: { id: 'javascript', name: 'JavaScript', icon: icon('javascript.svg'), url: 'https://tc39.es/ecma262/' },
  html: { id: 'html', name: 'HTML', icon: icon('html.svg'), url: 'https://html.spec.whatwg.org/multipage/' },
  css: { id: 'css', name: 'CSS', icon: icon('css.svg'), url: 'https://www.w3.org/Style/CSS/' },
  react: { id: 'react', name: 'React.js', icon: icon('react.svg'), url: 'https://react.dev/' },
  nextjs: { id: 'nextjs', name: 'Next.js', icon: icon('nextjs.svg'), url: 'https://nextjs.org/' },
  haml: { id: 'haml', name: 'Haml', icon: icon('haml.svg'), url: 'https://haml.info/' },
  materialUi: { id: 'material-ui', name: 'Material UI', icon: icon('material-ui.svg'), url: 'https://mui.com/material-ui/' },
  tailwind: { id: 'tailwindcss', name: 'Tailwind CSS', icon: icon('tailwindcss.svg'), url: 'https://tailwindcss.com/' },
  bootstrap: { id: 'bootstrap', name: 'Bootstrap', icon: icon('bootstrap.svg'), url: 'https://getbootstrap.com/' },
  rails: { id: 'rails', name: 'Ruby on Rails', icon: icon('rails.svg'), url: 'https://rubyonrails.org/' },
  postgresql: { id: 'postgresql', name: 'PostgreSQL', icon: icon('postgresql.svg'), url: 'https://www.postgresql.org/' },
  redis: { id: 'redis', name: 'Redis', icon: icon('redis.svg'), url: 'https://redis.io/' },
  sidekiq: { id: 'sidekiq', name: 'Sidekiq', icon: icon('sidekiq.svg'), url: 'https://sidekiq.org/' },
  aws: { id: 'aws', name: 'AWS', icon: icon('aws.svg'), url: 'https://aws.amazon.com/' },
  docker: { id: 'docker', name: 'Docker', icon: icon('docker.svg'), url: 'https://www.docker.com/' },
  buildkite: { id: 'buildkite', name: 'Buildkite', icon: icon('buildkite.svg'), url: 'https://buildkite.com/' },
  rollbar: { id: 'rollbar', name: 'Rollbar', icon: icon('rollbar.svg'), url: 'https://rollbar.com/' },
  rspec: { id: 'rspec', name: 'RSpec', icon: icon('rspec.svg'), url: 'https://rspec.info/' },
  github: { id: 'github', name: 'GitHub', icon: icon('github.svg'), url: 'https://github.com/' },
  claudeCode: { id: 'claude-code', name: 'Claude Code', icon: icon('claude-code.svg'), url: 'https://code.claude.com/docs/en/overview' },
  coderabbit: { id: 'coderabbit', name: 'CodeRabbit', icon: icon('coderabbit.svg'), url: 'https://www.coderabbit.ai/' },
  jira: { id: 'jira', name: 'Jira', icon: icon('jira.svg'), url: 'https://www.atlassian.com/software/jira' },
  confluence: { id: 'confluence', name: 'Confluence', icon: icon('confluence.svg'), url: 'https://www.atlassian.com/software/confluence' },
  webix: { id: 'webix', name: 'Webix', icon: icon('webix.svg'), url: 'https://webix.com/' },
  nodejs: { id: 'nodejs', name: 'Node.js', icon: icon('nodejs.svg'), url: 'https://nodejs.org/' },
  expressjs: { id: 'expressjs', name: 'Express.js', icon: icon('expressjs.svg'), url: 'https://expressjs.com/' },
  mssql: { id: 'mssql', name: 'Microsoft SQL Server (MSSQL)', icon: icon('mssql.svg'), url: 'https://www.microsoft.com/en-us/sql-server' },
  tomcat: { id: 'tomcat', name: 'Apache Tomcat', icon: icon('tomcat.svg'), url: 'https://tomcat.apache.org/' },
  sourcetree: { id: 'sourcetree', name: 'Sourcetree', icon: icon('sourcetree.svg'), url: 'https://www.sourcetreeapp.com/' },
  manualTesting: { id: 'manual-testing', name: 'Manual testing', icon: icon('manual-testing.svg'), note: 'Testing practice' },
  nestjs: { id: 'nestjs', name: 'NestJS', icon: icon('nestjs.svg'), url: 'https://nestjs.com/' },
  typescript: { id: 'typescript', name: 'TypeScript', icon: icon('typescript.svg'), url: 'https://www.typescriptlang.org/' },
  delphi: { id: 'delphi', name: 'Delphi', icon: icon('delphi.svg'), url: 'https://www.embarcadero.com/products/delphi' },
  vite: { id: 'vite', name: 'Vite', icon: icon('vite.svg'), url: 'https://vite.dev/' },
  reactRouter: { id: 'react-router', name: 'React Router', icon: icon('reactrouter.svg'), url: 'https://reactrouter.com/' },
  vitest: { id: 'vitest', name: 'Vitest', icon: icon('vitest.svg'), url: 'https://vitest.dev/' },
  prisma: { id: 'prisma', name: 'Prisma', icon: icon('prisma.svg'), url: 'https://www.prisma.io/' },
  socketIo: { id: 'socket-io', name: 'Socket.IO', icon: icon('socketdotio.svg'), url: 'https://socket.io/' },
  tiptap: { id: 'tiptap', name: 'Tiptap', icon: icon('tiptap.png'), url: 'https://tiptap.dev/' },
  jest: { id: 'jest', name: 'Jest', icon: icon('jest.svg'), url: 'https://jestjs.io/' },
  playwright: { id: 'playwright', name: 'Playwright', icon: icon('playwright.svg'), url: 'https://playwright.dev/' },
  dockerCompose: { id: 'docker-compose', name: 'Docker Compose', icon: icon('docker.svg'), url: 'https://docs.docker.com/compose/' },
} satisfies Record<string, TechItem>;

export type TechKey = keyof typeof TECH;
