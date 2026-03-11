'use client'

import { motion } from 'framer-motion'
import { Search, Filter, Heart, ExternalLink } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Busque',
    description: 'Digite o modelo, marca ou características do carro que você procura.',
    color: 'bg-primary',
  },
  {
    icon: Filter,
    title: 'Filtre',
    description: 'Refine os resultados por preço, ano, quilometragem e muito mais.',
    color: 'bg-accent',
  },
  {
    icon: Heart,
    title: 'Compare',
    description: 'Salve seus favoritos e compare até 4 veículos lado a lado.',
    color: 'bg-primary-dark',
  },
  {
    icon: ExternalLink,
    title: 'Contate',
    description: 'Encontre o melhor preço e fale direto com o vendedor na plataforma original.',
    color: 'bg-primary',
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Como funciona
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Encontre o carro dos seus sonhos em 4 passos simples
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-border" />
              )}
              
              <div className="relative flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
