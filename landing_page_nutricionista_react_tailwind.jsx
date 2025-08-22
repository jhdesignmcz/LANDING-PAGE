import React from "react";
import { motion } from "framer-motion";
import { HeartPulse, Apple, Salad, Leaf, Dumbbell, CheckCircle2, Star, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

/**
 * Landing Page de Nutricionista
 * - Clean & moderno, com paleta verde suave
 * - Seções: Hero, Benefícios, Serviços, Sobre, Depoimentos, Planos, FAQ, Contato, Footer
 * - Tailwind + shadcn/ui + framer-motion
 */

const features = [
  { icon: Apple, title: "Plano Alimentar Personalizado", desc: "Protocolos alinhados ao seu objetivo, rotina e preferências." },
  { icon: Dumbbell, title: "Nutrição Esportiva", desc: "Performance, composição corporal e recuperação estratégica." },
  { icon: Leaf, title: "Emagrecimento Sustentável", desc: "Hábitos reais, sem fórmulas milagrosas — resultados duradouros." },
  { icon: Salad, title: "Gastro & Bem-Estar", desc: "Saúde intestinal, energia e qualidade do sono em 1º lugar." },
];

const services = [
  {
    title: "Consulta Inicial (60-75min)",
    price: "R$ 280",
    bullets: [
      "Anamnese completa e avaliação de hábitos",
      "Objetivos claros e metas realistas",
      "Plano alimentar inicial e orientações práticas",
    ],
  },
  {
    title: "Acompanhamento Mensal",
    price: "R$ 390",
    highlight: true,
    bullets: [
      "Ajustes semanais do plano",
      "Check-ins por WhatsApp",
      "Estratégias de rotina e mercado",
    ],
  },
  {
    title: "Nutrição Esportiva",
    price: "R$ 450",
    bullets: [
      "Períodos de treino (off/peak)",
      "Suplementação baseada em evidência",
      "Estratégias pré e pós-treino",
    ],
  },
];

const faqs = [
  {
    q: "Atende online e presencial?",
    a: "Sim. Atendo online para todo o Brasil e presencial em consultório (agendamento por WhatsApp).",
  },
  { q: "O plano inclui lista de compras?", a: "Sim, envio lista de compras e sugestões de refeição simples e acessíveis." },
  { q: "Como são os check-ins?", a: "Semana a semana, via WhatsApp. Ajustes rápidos conforme rotina e resposta ao plano." },
  { q: "Posso manter minhas preferências?", a: "Com certeza. O plano respeita cultura alimentar, orçamento e restrições." },
];

const testimonials = [
  {
    name: "Marina S.",
    text: "Perdi 7kg em 10 semanas sem passar fome. O plano foi realista e combinou com minha rotina.",
  },
  {
    name: "Lucas T.",
    text: "Melhorei performance na corrida e recuperei mais rápido. Suplementação muito bem ajustada!",
  },
  {
    name: "Carla M.",
    text: "Sem dietas mirabolantes. Aprendi a organizar minhas refeições e hoje me sinto com mais energia.",
  },
];

export default function NutriLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-emerald-50 text-zinc-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-emerald-600 grid place-items-center text-white shadow-sm">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 leading-tight">Nutricionista</p>
              <h1 className="font-semibold -mt-1">Dra. Júlia Almeida</h1>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#beneficios" className="hover:text-emerald-700">Benefícios</a>
            <a href="#servicos" className="hover:text-emerald-700">Serviços</a>
            <a href="#sobre" className="hover:text-emerald-700">Sobre</a>
            <a href="#planos" className="hover:text-emerald-700">Planos</a>
            <a href="#faq" className="hover:text-emerald-700">FAQ</a>
            <Button className="bg-emerald-600 hover:bg-emerald-700 rounded-2xl px-5">Agendar</Button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge className="bg-emerald-100 text-emerald-700 rounded-xl">Atendimento Online & Presencial</Badge>
          <h2 className="mt-4 text-4xl/tight sm:text-5xl font-semibold">
            Nutrição baseada em evidências,
            <span className="text-emerald-600"> alinhada à sua rotina</span>
          </h2>
          <p className="mt-4 text-zinc-600 max-w-prose">
            Planos práticos, sem extremismos. Resultados sustentáveis com foco em saúde, performance e bem-estar.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button className="bg-emerald-600 hover:bg-emerald-700 rounded-2xl px-6 py-5 text-base">Agendar Avaliação</Button>
            <Button variant="outline" className="rounded-2xl px-6 py-5 text-base border-emerald-200 hover:bg-emerald-50">
              Ver Planos
            </Button>
          </div>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-zinc-600">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-600"/> Atendimento humanizado</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-600"/> Sem dietas restritivas absurdas</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-600"/> Planos flexíveis e acessíveis</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-600"/> Evidência científica atualizada</li>
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="relative">
            <div className="absolute inset-0 -z-10 bg-emerald-200/50 blur-3xl rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1600&auto=format&fit=crop"
              alt="Nutricionista atendendo paciente"
              className="w-full h-[420px] object-cover rounded-3xl shadow-lg"
            />
          </div>
        </motion.div>
      </section>

      {/* BENEFÍCIOS */}
      <section id="beneficios" className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <Card key={i} className={`rounded-3xl ${i===1?"border-emerald-200":""}`}>
              <CardHeader>
                <div className="h-11 w-11 rounded-2xl bg-emerald-100 text-emerald-700 grid place-items-center">
                  <f.icon className="h-6 w-6" />
                </div>
                <CardTitle className="mt-3 text-lg">{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-zinc-600 -mt-2">{f.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* SERVIÇOS/PLANOS */}
      <section id="servicos" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h3 className="text-3xl font-semibold">Serviços & Planos</h3>
            <p className="text-zinc-600">Escolha o formato que melhor se encaixa no seu momento.</p>
          </div>
          <Badge className="bg-zinc-100 text-zinc-700 rounded-xl">Sem fidelidade</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Card key={i} className={`rounded-3xl ${s.highlight?"border-emerald-300 shadow-[0_8px_40px_-12px_rgba(16,185,129,0.25)]":""}`}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {s.title}
                  {s.highlight && <Badge className="bg-emerald-600 hover:bg-emerald-700">Mais escolhido</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold text-emerald-700">{s.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                  {s.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0"/>{b}</li>
                  ))}
                </ul>
                <Button className="mt-6 w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700">Agendar</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1540408053080-dffa2db6d03c?q=80&w=1600&auto=format&fit=crop"
            alt="Nutricionista em consultório"
            className="w-full h-[420px] object-cover rounded-3xl shadow-lg"
          />
        </div>
        <div>
          <h3 className="text-3xl font-semibold">Sobre a profissional</h3>
          <p className="mt-4 text-zinc-600">
            Sou a <strong>Dra. Júlia Almeida</strong>, nutricionista (CRN-XX) com especialização em Nutrição Clínica e Esportiva. Trabalho com
            protocolos personalizados e foco em comportamento alimentar — tudo baseado em evidências científicas e adaptado à sua realidade.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-zinc-700">
            <li className="flex items-center gap-2"><Star className="h-5 w-5 text-emerald-600"/> +1.500 pacientes acompanhados</li>
            <li className="flex items-center gap-2"><Star className="h-5 w-5 text-emerald-600"/> 8+ anos de experiência</li>
            <li className="flex items-center gap-2"><Star className="h-5 w-5 text-emerald-600"/> Atleta amadora de corrida</li>
            <li className="flex items-center gap-2"><Star className="h-5 w-5 text-emerald-600"/> Palestrante e educadora em saúde</li>
          </ul>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h3 className="text-3xl font-semibold">Resultados que inspiram</h3>
          <p className="text-zinc-600">Histórias reais de quem já transformou a relação com a comida.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} className="rounded-3xl">
              <CardContent className="pt-6">
                <p className="text-zinc-700">“{t.text}”</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-zinc-500">
                  <div className="h-8 w-8 rounded-full bg-emerald-200" />
                  <span>{t.name}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h3 className="text-3xl font-semibold">Planos que cabem na sua rotina</h3>
          <p className="text-zinc-600">Transparência e flexibilidade para você começar hoje.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Card key={`p-${i}`} className="rounded-3xl">
              <CardHeader>
                <CardTitle>{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold text-emerald-700">{s.price}</p>
                <Button className="mt-4 w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700">Começar agora</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h3 className="text-3xl font-semibold">Perguntas frequentes</h3>
          <p className="text-zinc-600">Tudo o que você precisa saber antes de agendar.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((f, i) => (
            <Card key={i} className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-lg">{f.q}</CardTitle>
              </CardHeader>
              <CardContent className="text-zinc-600">{f.a}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h3 className="text-3xl font-semibold">Agende sua avaliação</h3>
          <p className="text-zinc-600">Preencha o formulário e retornarei em até 24h úteis.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="rounded-3xl lg:col-span-2">
            <CardContent className="pt-6">
              <form onSubmit={(e)=>e.preventDefault()} className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-sm text-zinc-600">Nome</label>
                  <Input placeholder="Seu nome" className="rounded-2xl" />
                </div>
                <div>
                  <label className="text-sm text-zinc-600">E-mail</label>
                  <Input type="email" placeholder="voce@email.com" className="rounded-2xl" />
                </div>
                <div>
                  <label className="text-sm text-zinc-600">Telefone (WhatsApp)</label>
                  <Input type="tel" placeholder="(00) 00000-0000" className="rounded-2xl" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm text-zinc-600">Mensagem</label>
                  <Textarea placeholder="Conte brevemente seu objetivo" className="rounded-2xl min-h-[120px]" />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700 py-6 text-base">Enviar</Button>
                </div>
              </form>
            </CardContent>
          </Card>
          <div className="grid gap-4">
            <Card className="rounded-3xl">
              <CardContent className="pt-6 flex items-start gap-3 text-zinc-700">
                <Phone className="h-5 w-5 text-emerald-600 mt-1"/>
                <div>
                  <p className="font-medium">WhatsApp</p>
                  <p className="text-sm text-zinc-600">(82) 9 9999-9999</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardContent className="pt-6 flex items-start gap-3 text-zinc-700">
                <Mail className="h-5 w-5 text-emerald-600 mt-1"/>
                <div>
                  <p className="font-medium">E-mail</p>
                  <p className="text-sm text-zinc-600">contato@drajulianutri.com</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardContent className="pt-6 flex items-start gap-3 text-zinc-700">
                <MapPin className="h-5 w-5 text-emerald-600 mt-1"/>
                <div>
                  <p className="font-medium">Consultório</p>
                  <p className="text-sm text-zinc-600">Av. Exemplo, 123 – Centro, Maceió/AL</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 grid md:grid-cols-3 gap-6 items-center">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-emerald-600 grid place-items-center text-white"><Leaf className="h-5 w-5"/></div>
            <p className="text-sm text-zinc-600">© {new Date().getFullYear()} Dra. Júlia Almeida</p>
          </div>
          <p className="text-sm text-zinc-600">CRN-XX • Nutrição baseada em evidências, acolhimento e resultados sustentáveis.</p>
          <div className="flex justify-start md:justify-end">
            <Button variant="outline" className="rounded-2xl border-emerald-200 hover:bg-emerald-50">Política de Privacidade</Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
