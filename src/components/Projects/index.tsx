import SectionTitle from "../SectionTitle";
import Flickball from "./components/Flickball";
import Guestlink from "./components/Guestlink";
import InfiniteSpell from "./components/InfiniteSpell";
import LudumProBono from "./components/LudumProBono";
import NewsDelivery from "./components/NewsDelivery";
import Simplifica from "./components/Simplifica";
import TCC from "./components/TCC";

export default function Projects() {
  return (
    <section id="projects" className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Portfólio"
          title="Projetos"
          description="Uma seleção de trabalhos pessoais, acadêmicos e profissionais."
        />
        <div className="grid gap-8 md:grid-cols-2">
          <Simplifica />
          <Guestlink />
          <InfiniteSpell />
          <TCC />
          <NewsDelivery />
          <Flickball />
          <LudumProBono />
        </div>
      </div>
    </section>
  );
}
