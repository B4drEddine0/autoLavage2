"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock, ArrowUpRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "+212659391584"
const INSTAGRAM_HANDLE = "auto.lavage_mobile"
const EMAIL = "autolavagemobile@gmail.com"

export function ContactSection() {
  const { t, dir } = useLanguage()

  const contactItems = [
    {
      icon: MessageCircle,
      label: t.contact.whatsapp,
      value: WHATSAPP_NUMBER,
      href: `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`,
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
      hoverBg: "group-hover:bg-green-500",
    },
    {
      icon: Instagram,
      label: t.contact.instagram,
      value: `@${INSTAGRAM_HANDLE}`,
      href: `https://instagram.com/${INSTAGRAM_HANDLE}`,
      color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
      hoverBg: "group-hover:bg-gradient-to-tr group-hover:from-yellow-500 group-hover:via-pink-500 group-hover:to-purple-500",
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      color: "bg-primary/10 text-primary",
      hoverBg: "group-hover:bg-primary",
    },
    {
      icon: MapPin,
      label: t.contact.location,
      value: "Nador, Oriental, Morocco",
      href: "https://maps.google.com/?q=Nador,Morocco",
      color: "bg-red-500/10 text-red-600 dark:text-red-400",
      hoverBg: "group-hover:bg-red-500",
    },
  ]

  const workingHours = [
    { day: dir === "rtl" ? "الإثنين - الجمعة" : "Lundi - Vendredi", time: "08:00 - 20:00" },
    { day: dir === "rtl" ? "السبت" : "Samedi", time: "09:00 - 18:00" },
    { day: dir === "rtl" ? "الأحد" : "Dimanche", time: "10:00 - 16:00" },
  ]

  return (
    <section id="contact" className="py-24 bg-background">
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
            {t.contact.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: dir === "rtl" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {contactItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="block group"
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 border-border hover:border-primary/30 overflow-hidden">
                    <CardContent className="flex items-start gap-4 p-6 relative">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${item.color} ${item.hoverBg} group-hover:text-white group-hover:scale-110`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        <p className="font-semibold text-foreground truncate" dir="ltr">{item.value}</p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4 rtl:right-auto rtl:left-4" />
                    </CardContent>
                  </Card>
                </motion.a>
              )
            })}
          </motion.div>

          {/* Working Hours & CTA */}
          <motion.div
            initial={{ opacity: 0, x: dir === "rtl" ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Working Hours */}
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {dir === "rtl" ? "ساعات العمل" : "Heures d'ouverture"}
                  </h3>
                </div>
                <div className="space-y-4">
                  {workingHours.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-border last:border-0 last:pb-0">
                      <span className="text-muted-foreground">{item.day}</span>
                      <span className="font-semibold text-foreground bg-secondary px-3 py-1 rounded-md text-sm" dir="ltr">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Service Areas */}
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {dir === "rtl" ? "مناطق الخدمة" : "Zones de service"}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[t.cities.nador, t.cities.salouane, t.cities.hassiBerkane, t.cities.alAroui, t.cities.zghanghan].map((city, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index }}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {city}
                    </motion.span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Button
              asChild
              size="lg"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg shadow-lg shadow-green-600/25 hover:shadow-xl transition-all"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {t.hero.whatsapp}
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
