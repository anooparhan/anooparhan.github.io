import {
  LuActivity, LuBot, LuBraces, LuBrainCircuit, LuBriefcase, LuChartNoAxesColumnIncreasing,
  LuClock3, LuCloudUpload, LuCodeXml, LuDatabase, LuFileSearch, LuFileText,
  LuGitBranch, LuGlobe, LuHeadset, LuInbox, LuKeyRound, LuLayers3, LuMail,
  LuNetwork, LuPhone, LuPlug, LuRadar, LuRectangleEllipsis, LuRefreshCw,
  LuSearch, LuServer, LuShieldCheck, LuSparkles, LuUsers, LuWallet, LuWorkflow, LuZap,
} from 'react-icons/lu'
import {
  SiApachekafka, SiCelery, SiDjango, SiDocker, SiFastapi, SiGitlab, SiGunicorn,
  SiJsonwebtokens, SiLinux, SiMeta, SiNginx, SiOpenai, SiPostgresql, SiPython,
  SiReact, SiRedis, SiSqlite,
} from 'react-icons/si'

const icons = {
  activity: LuActivity,
  bot: LuBot,
  briefcase: LuBriefcase,
  chart: LuChartNoAxesColumnIncreasing,
  clock: LuClock3,
  cloud: LuCloudUpload,
  code: LuBraces,
  database: LuDatabase,
  file: LuFileText,
  git: LuGitBranch,
  globe: LuGlobe,
  inbox: LuInbox,
  layers: LuLayers3,
  mail: LuMail,
  network: LuNetwork,
  phone: LuPhone,
  radar: LuRadar,
  refresh: LuRefreshCw,
  search: LuSearch,
  server: LuServer,
  shield: LuShieldCheck,
  sparkles: LuSparkles,
  support: LuHeadset,
  users: LuUsers,
  wallet: LuWallet,
  workflow: LuWorkflow,
  zap: LuZap,
}

const technologyIcons = {
  Python: SiPython,
  Django: SiDjango,
  DRF: LuCodeXml,
  FastAPI: SiFastapi,
  React: SiReact,
  'REST APIs': LuPlug,
  Microservices: LuNetwork,
  Celery: SiCelery,
  'Celery Beat': LuClock3,
  Redis: SiRedis,
  Kafka: SiApachekafka,
  'Apache Kafka': SiApachekafka,
  'OpenAI API': SiOpenai,
  OpenAI: SiOpenai,
  RAG: LuFileSearch,
  'AI chatbots': LuBot,
  'LLM integration': LuBrainCircuit,
  'Meta Graph API': SiMeta,
  'Meta APIs': SiMeta,
  Webhooks: LuZap,
  'HTTP / SSL': LuActivity,
  'DNS / WHOIS': LuGlobe,
  'SMTP Alerts': LuMail,
  'Domain watch': LuRadar,
  PostgreSQL: SiPostgresql,
  SQLite: SiSqlite,
  'Query optimization': LuSearch,
  'Linux hosting': SiLinux,
  Linux: SiLinux,
  Docker: SiDocker,
  Nginx: SiNginx,
  Gunicorn: SiGunicorn,
  'GitLab CI/CD': SiGitlab,
  JWT: SiJsonwebtokens,
  OAuth: LuKeyRound,
  'OTP authentication': LuRectangleEllipsis,
  'Role-based access': LuUsers,
}

export function Icon({ name }) {
  const Glyph = icons[name] ?? LuWorkflow
  return <Glyph aria-hidden="true" />
}

export function TechnologyIcon({ name }) {
  const Glyph = technologyIcons[name] ?? LuCodeXml
  return <Glyph aria-hidden="true" />
}
