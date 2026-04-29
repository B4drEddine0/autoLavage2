"use client"

import { motion } from "framer-motion"
import { Truck, Users, Leaf, ShieldCheck } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"

const reasonIcons = {
  mobile: Truck,
  professional: Users,
  products: Leaf,
  guarantee: ShieldCheck,
}

export function WhyUsSection() {
  const { t, dir } = useLanguage()

  const reasons = [
    { key: "mobile" as const, ...t.whyUs.reasons.mobile },
    { key: "professional" as const, ...t.whyUs.reasons.professional },
    { key: "products" as const, ...t.whyUs.reasons.products },
    { key: "guarantee" as const, ...t.whyUs.reasons.guarantee },
  ]

  return (
    <section id="why-us" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: dir === "rtl" ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden">
                <Image
                  src="/images/service-exterior.jpg"
                  alt="Exterior car wash"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative h-32 md:h-48 rounded-2xl overflow-hidden">
                <Image
                  src="/images/service-polish.jpg"
                  alt="Car polishing"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative h-32 md:h-48 rounded-2xl overflow-hidden">
                <Image
                  src="/images/service-interior.jpg"
                  alt="Interior cleaning"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden bg-primary flex items-center justify-center">
                <div className="text-center p-6">
                  <span className="block text-5xl md:text-6xl font-bold text-primary-foreground">5+</span>
                  <span className="text-primary-foreground/80 text-sm md:text-base">
                    {t.hero.stats.experience}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: dir === "rtl" ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              {t.whyUs.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              {t.whyUs.subtitle}
            </p>

            <div className="space-y-6">
              {reasons.map((reason, index) => {
                const Icon = reasonIcons[reason.key]
                return (
                  <motion.div
                    key={reason.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-5 group"
                  >
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {reason.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
