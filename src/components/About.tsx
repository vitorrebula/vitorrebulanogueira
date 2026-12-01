import { RevealGroup, RevealItem } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const VALUES = [
  {
    title: 'Qualidade técnica',
    description: 'Código testado e revisado, com atenção aos detalhes e à visão do cliente.',
  },
  {
    title: 'Autonomia',
    description: 'Do levantamento com as áreas de negócio até a solução em produção.',
  },
  {
    title: 'Aprendizado contínuo',
    description: 'Hackathons e projetos pessoais para testar tecnologias novas.',
  },
  {
    title: 'IA usada com responsabilidade',
    description: 'Uso IA todos os dias, com testes e revisão antes de o código ser integrado.',
  },
]

export function About() {
  return (
    <section id="sobre" className="relative border-b border-line py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <SectionHeading index="01" label="Sobre" title="Do backend ao frontend, perto de quem usa." />

          <div className="lg:pt-2">
            <RevealItem>
              <p className="max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">
                Comecei a trabalhar com desenvolvimento em 2022. De lá para cá, passei por logística, simulação
                industrial e processos jurídicos e fiscais. Trabalho com APIs REST, integrações, mensageria e
                interfaces web, e gosto de entender o problema com quem vai usar o sistema.
              </p>
              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">
                Estudo Engenharia de Software na PUC Minas desde 2023, com conclusão prevista para 2027/1. Moro em
                Belo Horizonte e estou aberto a trabalho remoto, híbrido ou presencial.
              </p>
            </RevealItem>

            <RevealGroup className="mt-12 divide-y divide-line border-t border-line">
              {VALUES.map((value) => (
                <RevealItem key={value.title} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-8">
                  <h3 className="font-mono text-sm text-paper">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{value.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
