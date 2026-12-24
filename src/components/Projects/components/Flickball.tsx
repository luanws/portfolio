import ProjectCard from "../../ProjectCard";

export default function Flickball() {
  return (
    <ProjectCard
      title="Flickball"
      image="/assets/projects/flickball.webp"
      demoUrl="https://luanws.github.io/flickball/"
      sourceUrl="https://github.com/luanws/flickball"
      stack={["Godot", "GDScript", "GitHub Actions"]}
    >
      Jogo de chute a gol em que o jogador puxa, mira e solta a bola. São
      200 fases em 20 cenários, com 100 mecânicas diferentes, loja de itens
      e um editor para criar as próprias fases. Feito em Godot, roda direto
      no navegador, com testes automatizados que vencem todas as fases antes
      de cada publicação.
    </ProjectCard>
  );
}
