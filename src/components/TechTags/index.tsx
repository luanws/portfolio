import { BiLogoPostgresql } from "react-icons/bi";
import { DiRedis } from "react-icons/di";
import {
  SiAmazonwebservices,
  SiAngular,
  SiArduino,
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiExpress,
  SiFastify,
  SiFirebase,
  SiFlask,
  SiGithubactions,
  SiGo,
  SiGodotengine,
  SiJavascript,
  SiKeras,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiOpenjdk,
  SiPrisma,
  SiPython,
  SiReact,
  SiRust,
  SiSpringboot,
  SiSqlalchemy,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiUnity,
  SiWebrtc,
} from "react-icons/si";

const icons = {
  Angular: SiAngular,
  Arduino: SiArduino,
  AWS: SiAmazonwebservices,
  "C#": SiDotnet,
  "C++": SiCplusplus,
  Docker: SiDocker,
  Expo: SiExpo,
  "Express.js": SiExpress,
  Fastify: SiFastify,
  Firebase: SiFirebase,
  Flask: SiFlask,
  GDScript: SiGodotengine,
  "GitHub Actions": SiGithubactions,
  Go: SiGo,
  Godot: SiGodotengine,
  Java: SiOpenjdk,
  JavaScript: SiJavascript,
  Keras: SiKeras,
  MongoDB: SiMongodb,
  n8n: SiN8N,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  OpenCV: SiOpencv,
  PostgreSQL: BiLogoPostgresql,
  Prisma: SiPrisma,
  Python: SiPython,
  React: SiReact,
  "React Native": SiReact,
  Redis: DiRedis,
  Rust: SiRust,
  "Spring Boot": SiSpringboot,
  SQLAlchemy: SiSqlalchemy,
  Supabase: SiSupabase,
  Tailwind: SiTailwindcss,
  TensorFlow: SiTensorflow,
  TypeScript: SiTypescript,
  Unity: SiUnity,
  WebRTC: SiWebrtc,
};

export type Tech = keyof typeof icons;

export default function TechTags({ stack }: { stack: Tech[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {stack.map((tech) => {
        const Icon = icons[tech];
        return (
          <li
            key={tech}
            className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300"
          >
            <Icon size={14} className="shrink-0" aria-hidden />
            {tech}
          </li>
        );
      })}
    </ul>
  );
}
