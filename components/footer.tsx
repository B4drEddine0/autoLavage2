"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, MessageCircle, Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "+212659391584"
const INSTAGRAM_HANDLE = "auto.lavage_mobile"
const EMAIL = "autolavagemobile@gmail.com"

export function Footer() {
  const { t, dir } = useLanguage()

  const socialLinks = [
    {
      icon: MessageCircle,
      href: `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`,
      label: "WhatsApp",
      color: "hover:bg-green-500 hover:text-white",
    },
    {
      icon: Instagram,
      href: `https://instagram.com/${INSTAGRAM_HANDLE}`,
      label: "Instagram",
      color: "hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-500 hover:text-white",
    },
    {
      icon: Mail,
      href: `mailto:${EMAIL}`,
      label: "Email",
      color: "hover:bg-primary hover:text-primary-foreground",
    },
    {
      icon: Phone,
      href: `tel:${WHATSAPP_NUMBER}`,
      label: "Phone",
      color: "hover:bg-primary hover:text-primary-foreground",
    },
  ]

  const quickLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#why-us", label: t.nav.whyUs },
    { href: "#services", label: t.nav.services },
    { href: "#testimonials", label: t.nav.testimonials },
    { href: "#reservation", label: t.nav.reservation },
    { href: "#contact", label: t.nav.contact },
  ]

  const cities = [
    t.cities.nador,
    t.cities.salouane,
    t.cities.hassiBerkane,
    t.cities.alAroui,
    t.cities.zghanghan,
  ]

  return (
    <footer className="bg-foreground dark:bg-card">
      {/* CTA Section */}
      <div className="border-b border-background/10 dark:border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-background dark:text-foreground mb-2">
                {dir === "rtl" ? "جاهز لغسيل سيارتك؟" : "Prêt à faire briller votre véhicule ?"}
              </h3>
              <p className="text-background/70 dark:text-muted-foreground">
                {dir === "rtl" ? "احجز موعدك الآن واستمتع بخدمة احترافية" : "Réservez maintenant et profitez d'un service professionnel"}
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 shadow-lg shadow-primary/30"
            >
              <a href="#reservation" className="flex items-center gap-2">
                {t.hero.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="AUTOLAVAGE MOBILE"
                width={56}
                height={56}
                className="w-14 h-14 object-contain bg-background rounded-xl p-1"
              />
              <div>
                <span className="font-serif font-bold text-lg text-background dark:text-foreground block">
                  AUTOLAVAGE
                </span>
                <span className="text-xs tracking-widest text-primary font-medium">
                  MOBILE
                </span>
              </div>
            </Link>
            <p className="text-background/70 dark:text-muted-foreground text-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-xl bg-background/10 dark:bg-secondary flex items-center justify-center text-background/80 dark:text-muted-foreground transition-all ${social.color}`}
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-background dark:text-foreground mb-6">
              {dir === "rtl" ? "روابط سريعة" : "Liens rapides"}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 dark:text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Service Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-background dark:text-foreground mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              {dir === "rtl" ? "مناطق الخدمة" : "Zones de service"}
            </h4>
            <ul className="space-y-3">
              {cities.map((city) => (
                <li key={city} className="text-background/70 dark:text-muted-foreground text-sm">
                  {city}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-background dark:text-foreground mb-6">
              {t.contact.title}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-background/70 dark:text-muted-foreground text-sm" dir="ltr">
                    {WHATSAPP_NUMBER}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-background/70 dark:text-muted-foreground text-sm">
                    {EMAIL}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-background/70 dark:text-muted-foreground text-sm">
                    @{INSTAGRAM_HANDLE}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-background/70 dark:text-muted-foreground text-sm">
                    {dir === "rtl" ? "متاحون 24/7" : "Disponible 24/7"}
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10 dark:border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/60 dark:text-muted-foreground">
              &copy; {new Date().getFullYear()} AUTOLAVAGE MOBILE. {t.footer.rights}.
            </p>
            <p className="text-sm text-background/60 dark:text-muted-foreground">
              Nador, Oriental - Maroc
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
