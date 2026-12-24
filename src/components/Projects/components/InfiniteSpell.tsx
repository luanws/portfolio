import ProjectCard from "../../ProjectCard";

export default function InfiniteSpell() {
  return (
    <ProjectCard
      title="Infinite Spell"
      image="/assets/projects/infinite-spell.gif"
      demoUrl="https://luanws.github.io/infinite-spell/"
      sourceUrl="https://github.com/luanws/infinite-spell-showcase"
      sourceLabel="Ver detalhes"
      stack={["Godot", "GDScript", "C++", "WebRTC", "Supabase", "PostgreSQL"]}
    >
      Jogo de puzzle em labirintos, em desenvolvimento, com demo no
      navegador. Um solver nativo em C++ resolve as fases por busca em
      largura e alimenta o gerador de fases, as dicas e os chefes. Tem
      cooperativo online com WebRTC, editor com fases da comunidade em
      Supabase e mais de 300 testes automatizados. Feito em Godot.
    </ProjectCard>
  );
}
