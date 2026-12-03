import {
  Container,
  ContainerAbout,
  ImgAbout,
  AboutContent,
  AboutMe,
  CurrentActivities,
  Formation,
} from "./styles";
import logoAbout from "../../assets/borboletaAbout.png";
import {
  IdentificationBadge,
  Stethoscope,
  Student,
} from "@phosphor-icons/react";

export function About() {
  return (
    <Container id="about">
      <ContainerAbout>
        <ImgAbout>
          <img src={logoAbout} />
        </ImgAbout>

        <AboutContent>
          <div>
            <AboutMe>
              <h3>Sobre mim</h3>
              <h1>Psicóloga Aline Santos</h1>
              <span>
                <Stethoscope size={32} weight="bold" /> CRP - 06/206352
              </span>
            </AboutMe>

            <Formation>
              <span>
                <Student size={32} weight="bold" />
                Formação Acadêmica
              </span>
              <p>
                Psicóloga graduada pelo Centro Universitário UniÍtalo, com
                formação complementar pela FMU. Sou pós-graduada em Análise do
                Comportamento Aplicada (ABA), Terapia Cognitivo-Comportamental
                (TCC) e Neuropsicologia pela Faculdade Líbano, com foco no
                desenvolvimento infantil e nos transtornos do
                neurodesenvolvimento, como o Transtorno do Espectro Autista
                (TEA) e o Transtorno do Déficit de Atenção com Hiperatividade
                (TDAH).
              </p>
            </Formation>

            <CurrentActivities>
              <span>
                <IdentificationBadge size={32} weight="bold" />
                Atividades Atuais
              </span>
              <p>
                Atuo na prática clínica com foco no desenvolvimento infantil e
                na orientação parental. Também exerço a supervisão clínica de
                psicólogos recém-formados, oferecendo direcionamento e suporte
                para uma atuação ética e segura. Além disso, coordeno um projeto
                de terapia social em uma instituição religiosa, ampliando o
                acesso ao cuidado psicológico para pessoas em situação de
                vulnerabilidade. Realizo ainda atendimentos online,
                proporcionando acolhimento, conforto e acessibilidade.
              </p>
            </CurrentActivities>
          </div>
        </AboutContent>
      </ContainerAbout>
    </Container>
  );
}
