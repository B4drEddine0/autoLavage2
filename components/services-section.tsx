"use client"

import { motion } from "framer-motion"
import { Check, Sparkles, Droplets, Car, Wrench, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"

const packageIcons = {
  basic: Droplets,
  standard: Car,
  premium: Sparkles,
  full: Wrench,
}

const packageImages = {
  basic: "/images/service-exterior.jpg",
  standard: "/images/service-interior.jpg",
  premium: "/images/service-polish.jpg",
  full: "/images/hero-bg.jpg",
}

export function ServicesSection() {
  const { t, dir } = useLanguage()

  const packages = [
    { key: "basic" as const, ...t.services.packages.basic, popular: false },
    { key: "standard" as const, ...t.services.packages.standard, popular: true },
    { key: "premium" as const, ...t.services.packages.premium, popular: false },
    { key: "full" as const, ...t.services.packages.full, popular: false },
  ]

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            {t.services.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => {
            const Icon = packageIcons[pkg.key]
            const image = packageImages[pkg.key]
            return (
              <motion.div
                key={pkg.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={`relative h-full overflow-hidden group transition-all duration-500 hover:shadow-2xl ${
                    pkg.popular
                      ? "border-primary border-2 shadow-lg"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {pkg.popular && (
                    <Badge className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground px-3 py-1">
                      {t.services.popular}
                    </Badge>
                  )}

                  {/* Image Header */}
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={image}
                      alt={pkg.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          pkg.popular
                            ? "bg-primary text-primary-foreground"
                            : "bg-card/90 backdrop-blur-sm text-primary"
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  <CardHeader className="pb-3">
                    <h3 className="text-xl font-bold text-foreground">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {pkg.description}
                    </p>
                  </CardHeader>

                  <CardContent className="pb-4">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="flex flex-col gap-4 pt-4 border-t border-border">
                    <div className="text-center w-full">
                      <span className="text-3xl font-bold text-foreground">
                        {pkg.price}
                      </span>
                      <span className="text-muted-foreground ms-1 text-sm">DHS</span>
                    </div>
                    <Button
                      asChild
                      className={`w-full group/btn ${
                        pkg.popular
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                      }`}
                    >
                      <a href="#reservation" className="flex items-center justify-center gap-2">
                        {t.services.book}
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground">
            {dir === "rtl" 
              ? "* الأسعار تبدأ من المبلغ المذكور وقد تختلف حسب نوع المركبة"
              : "* Les prix commencent à partir du montant indiqué et peuvent varier selon le type de véhicule"
            }
          </p>
        </motion.div>
      </div>
    </section>
  )
}
