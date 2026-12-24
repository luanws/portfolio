import ProjectCard from "../../ProjectCard";

export default function Simplifica() {
  return (
    <ProjectCard
      title="sua.ia Simplifica"
      image="/assets/projects/simplifica.webp"
      demoUrl="https://suaia.net/pt/simplifica"
      stack={["TypeScript", "Next.js", "Node.js", "Fastify", "Prisma", "PostgreSQL", "Go", "Rust", "Docker"]}
    >
      Plataforma de atendimento com Inteligência Artificial da sua.ia, minha
      empresa, desenvolvida em equipe. Reúne WhatsApp, Instagram e Facebook em
      um só painel, com respostas automáticas, editor visual de fluxos,
      agenda, pedidos e planilhas. O backend atualiza o painel em tempo real
      e usa três gateways de WhatsApp (TypeScript, Go e Rust) com o mesmo
      contrato, trocados sem novo QR code.
    </ProjectCard>
  );
}
