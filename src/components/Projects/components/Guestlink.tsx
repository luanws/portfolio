import ProjectCard from "../../ProjectCard";

export default function Guestlink() {
  return (
    <ProjectCard
      title="Guestlink"
      image="/assets/projects/guestlink.png"
      demoUrl="https://guestlink.vercel.app/"
      sourceUrl="https://github.com/luanws/guestlink"
      stack={["TypeScript", "Next.js", "React Native", "Expo", "Firebase", "Tailwind"]}
    >
      App para criar convites de eventos e acompanhar as confirmações. O
      organizador monta o convite no celular e envia um link, e o convidado
      confirma a presença pelo navegador, sem instalar nada nem criar conta.
      Cada link é um token assinado que identifica o convite e o limite de
      acompanhantes. O app está publicado na Google Play.
    </ProjectCard>
  );
}