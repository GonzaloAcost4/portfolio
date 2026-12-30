import type { IconType } from 'react-icons';
import { FaAws } from 'react-icons/fa6';
import {
  SiAnsible,
  SiCloudflare,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiLangchain,
  SiLeaflet,
  SiLinux,
  SiMetabase,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiPandas,
  SiPostgresql,
  SiPwa,
  SiPytest,
  SiPython,
  SiReact,
  SiRender,
  SiSqlalchemy,
  SiStreamlit,
  SiSupabase,
  SiTerraform,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { Cloud, Cpu, Database, Globe, Layers, Shield, Sparkles } from 'lucide-react';

const ICON_MAP: Record<string, IconType> = {
  'AWS S3': FaAws,
  'Amazon S3': FaAws,
  'AWS Lambda': FaAws,
  'AWS EC2': FaAws,
  EC2: FaAws,
  EventBridge: FaAws,
  'AWS SSM': FaAws,
  SSM: FaAws,
  SNS: FaAws,
  'SNS & CloudWatch': FaAws,
  CloudWatch: FaAws,
  IAM: FaAws,
  'Amazon Bedrock': FaAws,
  Bedrock: FaAws,
  'AWS Amplify': FaAws,
  'API Gateway': FaAws,
  CloudFormation: FaAws,
  Terraform: SiTerraform,
  Ansible: SiAnsible,
  'Docker Compose': SiDocker,
  Docker: SiDocker,
  Supabase: SiSupabase,
  'Supabase Edge': SiSupabase,
  'Supabase Edge Functions': SiSupabase,
  'Cloudflare Workers': SiCloudflare,
  Linux: SiLinux,
  Git: SiGit,
  Python: SiPython,
  Pandas: SiPandas,
  Psycopg: SiPostgresql,
  SQLAlchemy: SiSqlalchemy,
  PostgreSQL: SiPostgresql,
  'PL/pgSQL': SiPostgresql,
  'MySQL 8.0': SiMysql,
  PyMySQL: SiMysql,
  Metabase: SiMetabase,
  LangChain: SiLangchain,
  Gemini: SiGooglegemini,
  Streamlit: SiStreamlit,
  Pytest: SiPytest,
  'GitHub Actions': SiGithubactions,
  n8n: SiN8N,
  'Next.js': SiNextdotjs,
  React: SiReact,
  Vite: SiVite,
  PWA: SiPwa,
  'Three.js': SiThreedotjs,
  TypeScript: SiTypescript,
  Leaflet: SiLeaflet,
  Render: SiRender,
};

export function TechIcon({ name, size = 14 }: { name: string; size?: number }) {
  const BrandIcon = ICON_MAP[name];
  if (BrandIcon) {
    return <BrandIcon size={size} className="stack-chip__icon" aria-hidden="true" />;
  }

  if (name.includes('PostGIS')) {
    return <Globe size={size} className="stack-chip__icon" aria-hidden="true" />;
  }
  if (name.includes('Weather')) {
    return <Cloud size={size} className="stack-chip__icon" aria-hidden="true" />;
  }
  if (name.includes('Medallion') || name.includes('Kimball') || name.includes('SCD')) {
    return <Layers size={size} className="stack-chip__icon" aria-hidden="true" />;
  }
  if (name.includes('RAG') || name.includes('Groq') || name.includes('Whisper') || name.includes('ChromaDB')) {
    return <Sparkles size={size} className="stack-chip__icon" aria-hidden="true" />;
  }
  if (name.includes('sqlglot') || name.includes('RLS')) {
    return <Shield size={size} className="stack-chip__icon" aria-hidden="true" />;
  }
  if (name.includes('SQL')) {
    return <Database size={size} className="stack-chip__icon" aria-hidden="true" />;
  }

  return <Cpu size={size} className="stack-chip__icon" aria-hidden="true" />;
}
