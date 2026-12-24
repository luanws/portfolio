import ProjectCard from "../../ProjectCard";

export default function NewsDelivery() {
  return (
    <ProjectCard
      title="News delivery"
      image="/assets/projects/news-delivery.png"
      stack={["TypeScript", "React Native", "Expo", "Express.js", "PostgreSQL"]}
    >
      App de rastreamento de entregas de jornais, desenvolvido na Logic-Press
      Brasil. O entregador segue a rota em um mapa, e o cliente recebe um
      aviso automático quando ele chega a 100 metros do endereço. As entregas
      ficam registradas para gerar relatórios. O acesso é restrito à equipe
      do jornal, por isso não há demonstração pública.
    </ProjectCard>
  );
}