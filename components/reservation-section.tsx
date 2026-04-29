"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Car, Bike, Bus, Phone, MessageCircle, CreditCard, Banknote, Building2, Calendar as CalendarIcon, Clock, User, MapPin, CheckCircle2, CalendarDays } from "lucide-react"
import { format } from "date-fns"
import { fr, ar, es } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"
import { cn } from "@/lib/utils"

const WHATSAPP_NUMBER = "212659391584"

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00"
]

export function ReservationSection() {
  const { t, dir, language } = useLanguage()
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    vehicleType: "car",
    city: "",
    service: "standard",
    time: "",
    notes: "",
    payment: "cash",
    contactMethod: "whatsappMsg",
  })

  const getLocale = () => {
    switch (language) {
      case "ar":
      case "darija":
        return ar
      case "es":
        return es
      default:
        return fr
    }
  }

  const cities = [
    { key: "nador", label: t.cities.nador },
    { key: "salouane", label: t.cities.salouane },
    { key: "hassiBerkane", label: t.cities.hassiBerkane },
    { key: "alAroui", label: t.cities.alAroui },
    { key: "zghanghan", label: t.cities.zghanghan },
  ]

  const services = [
    { key: "basic", label: t.services.packages.basic.name, price: "49" },
    { key: "standard", label: t.services.packages.standard.name, price: "89" },
    { key: "premium", label: t.services.packages.premium.name, price: "139" },
    { key: "full", label: t.services.packages.full.name, price: "299" },
  ]

  const vehicles = [
    { key: "car", label: t.reservation.vehicles.car, icon: Car },
    { key: "motorcycle", label: t.reservation.vehicles.motorcycle, icon: Bike },
    { key: "bus", label: t.reservation.vehicles.bus, icon: Bus },
    { key: "taxi", label: t.reservation.vehicles.taxi, icon: Car },
  ]

  const payments = [
    { key: "cash", label: t.reservation.payments.cash, icon: Banknote },
    { key: "card", label: t.reservation.payments.card, icon: CreditCard },
    { key: "transfer", label: t.reservation.payments.transfer, icon: Building2 },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const selectedCity = cities.find(c => c.key === formData.city)?.label || formData.city
    const selectedService = services.find(s => s.key === formData.service)?.label || formData.service
    const selectedVehicle = vehicles.find(v => v.key === formData.vehicleType)?.label || formData.vehicleType
    const selectedPayment = payments.find(p => p.key === formData.payment)?.label || formData.payment
    const formattedDate = selectedDate ? format(selectedDate, "EEEE, d MMMM yyyy", { locale: getLocale() }) : ""

    const message = `
*AUTOLAVAGE MOBILE - Nouvelle Réservation*
━━━━━━━━━━━━━━━━━━━━━
👤 *Nom:* ${formData.name}
📱 *Téléphone:* ${formData.phone}
🚗 *Véhicule:* ${selectedVehicle}
📍 *Ville:* ${selectedCity}
🧼 *Service:* ${selectedService}
📅 *Date:* ${formattedDate}
⏰ *Heure:* ${formData.time}
💳 *Paiement:* ${selectedPayment}
${formData.notes ? `📝 *Notes:* ${formData.notes}` : ""}
━━━━━━━━━━━━━━━━━━━━━
    `.trim()

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank")
  }

  const steps = [
    { icon: Car, label: dir === "rtl" ? "اختر المركبة" : "VEHICULE" },
    { icon: CalendarIcon, label: dir === "rtl" ? "حدد الموعد" : "RENDEZ-VOUS" },
    { icon: CheckCircle2, label: dir === "rtl" ? "تأكيد" : "CONFIRMER" },
  ]

  return (
    <section id="reservation" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t.reservation.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {t.reservation.subtitle}
          </p>

          {/* Steps Indicator */}
          <div className="flex justify-center items-center gap-4 md:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center gap-2 md:gap-3">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                  <step.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-foreground hidden md:block">
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div className="w-8 md:w-16 h-0.5 bg-primary/30 rounded-full" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: dir === "rtl" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="relative h-[700px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/service-exterior.jpg"
                alt="Car wash service"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-background/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      <Phone className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">WhatsApp</p>
                      <p className="text-foreground font-bold text-lg" dir="ltr">+212 659 391 584</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {dir === "rtl" 
                      ? "متاحون 24/7 للإجابة على استفساراتكم"
                      : "Disponible 24/7 pour répondre à vos questions"
                    }
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: dir === "rtl" ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Card className="shadow-2xl border-0 bg-card">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center gap-2 text-foreground text-xs uppercase tracking-wider font-semibold">
                        <User className="w-4 h-4 text-primary" />
                        {t.reservation.name}
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-background border-input focus:border-primary h-12"
                        placeholder={dir === "rtl" ? "أدخل اسمك الكامل" : "Entrez votre nom"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2 text-foreground text-xs uppercase tracking-wider font-semibold">
                        <Phone className="w-4 h-4 text-primary" />
                        {t.reservation.phone}
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="bg-background border-input focus:border-primary h-12"
                        dir="ltr"
                        placeholder="+212 6XX XXX XXX"
                      />
                    </div>
                  </div>

                  {/* Vehicle Type */}
                  <div className="space-y-3">
                    <Label className="flex items-center gap-2 text-foreground text-xs uppercase tracking-wider font-semibold">
                      <Car className="w-4 h-4 text-primary" />
                      {t.reservation.vehicleType}
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {vehicles.map((vehicle) => {
                        const Icon = vehicle.icon
                        const isSelected = formData.vehicleType === vehicle.key
                        return (
                          <motion.button
                            key={vehicle.key}
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setFormData({ ...formData, vehicleType: vehicle.key })}
                            className={cn(
                              "p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2",
                              isSelected
                                ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                                : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground bg-background"
                            )}
                          >
                            <Icon className={cn("w-8 h-8", isSelected ? "text-primary-foreground" : "")} />
                            <span className="text-xs font-semibold uppercase tracking-wider">{vehicle.label}</span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>

                  {/* City & Service */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-foreground text-xs uppercase tracking-wider font-semibold">
                        <MapPin className="w-4 h-4 text-primary" />
                        {t.reservation.city}
                      </Label>
                      <Select
                        value={formData.city}
                        onValueChange={(value) => setFormData({ ...formData, city: value })}
                      >
                        <SelectTrigger className="bg-background border-input h-12">
                          <SelectValue placeholder={t.reservation.city} />
                        </SelectTrigger>
                        <SelectContent>
                          {cities.map((city) => (
                            <SelectItem key={city.key} value={city.key}>
                              {city.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground text-xs uppercase tracking-wider font-semibold">{t.reservation.service}</Label>
                      <Select
                        value={formData.service}
                        onValueChange={(value) => setFormData({ ...formData, service: value })}
                      >
                        <SelectTrigger className="bg-background border-input h-12">
                          <SelectValue placeholder={t.reservation.service} />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service.key} value={service.key}>
                              {service.label} - {service.price} DHS
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Date & Time - Professional Pickers */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Date Picker */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-foreground text-xs uppercase tracking-wider font-semibold">
                        <CalendarDays className="w-4 h-4 text-primary" />
                        {t.reservation.date}
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full h-12 justify-start text-left font-normal bg-background border-input hover:bg-accent",
                              !selectedDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                            {selectedDate ? (
                              <span className="font-medium">
                                {format(selectedDate, "EEEE, d MMM yyyy", { locale: getLocale() })}
                              </span>
                            ) : (
                              <span>{dir === "rtl" ? "اختر التاريخ" : "Sélectionner une date"}</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Time Picker */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-foreground text-xs uppercase tracking-wider font-semibold">
                        <Clock className="w-4 h-4 text-primary" />
                        {t.reservation.time}
                      </Label>
                      <Select
                        value={formData.time}
                        onValueChange={(value) => setFormData({ ...formData, time: value })}
                      >
                        <SelectTrigger className="bg-background border-input h-12">
                          <SelectValue placeholder={dir === "rtl" ? "اختر الوقت" : "Sélectionner l'heure"} />
                        </SelectTrigger>
                        <SelectContent className="max-h-[280px]">
                          <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            {dir === "rtl" ? "الصباح" : "Matin"}
                          </div>
                          {timeSlots.slice(0, 8).map((time) => (
                            <SelectItem key={time} value={time} className="font-medium">
                              {time}
                            </SelectItem>
                          ))}
                          <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-t mt-1 pt-2">
                            {dir === "rtl" ? "بعد الظهر" : "Après-midi"}
                          </div>
                          {timeSlots.slice(8).map((time) => (
                            <SelectItem key={time} value={time} className="font-medium">
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-3">
                    <Label className="text-foreground text-xs uppercase tracking-wider font-semibold">{t.reservation.payment}</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {payments.map((payment) => {
                        const Icon = payment.icon
                        const isSelected = formData.payment === payment.key
                        return (
                          <motion.button
                            key={payment.key}
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setFormData({ ...formData, payment: payment.key })}
                            className={cn(
                              "p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2",
                              isSelected
                                ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                                : "border-border hover:border-primary/50 text-muted-foreground bg-background"
                            )}
                          >
                            <Icon className="w-6 h-6" />
                            <span className="text-xs font-semibold uppercase tracking-wider">{payment.label}</span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Contact Method */}
                  <div className="space-y-3">
                    <Label className="text-foreground text-xs uppercase tracking-wider font-semibold">{t.reservation.contact}</Label>
                    <RadioGroup
                      value={formData.contactMethod}
                      onValueChange={(value) => setFormData({ ...formData, contactMethod: value })}
                      className="flex flex-wrap gap-6"
                    >
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <RadioGroupItem value="whatsappMsg" id="whatsappMsg" className="border-primary text-primary" />
                        <Label htmlFor="whatsappMsg" className="flex items-center gap-2 cursor-pointer text-foreground font-medium">
                          <MessageCircle className="w-4 h-4 text-green-600" />
                          {t.reservation.whatsappMsg}
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <RadioGroupItem value="whatsappCall" id="whatsappCall" className="border-primary text-primary" />
                        <Label htmlFor="whatsappCall" className="flex items-center gap-2 cursor-pointer text-foreground font-medium">
                          <Phone className="w-4 h-4 text-green-600" />
                          {t.reservation.whatsappCall}
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-foreground text-xs uppercase tracking-wider font-semibold">{t.reservation.notes}</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="bg-background border-input min-h-[100px] resize-none"
                      placeholder={dir === "rtl" ? "أي تفاصيل إضافية..." : "Détails supplémentaires..."}
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-sm font-bold uppercase tracking-wider shadow-xl shadow-primary/30 hover:shadow-2xl transition-all"
                  >
                    <MessageCircle className="w-5 h-5 me-2" />
                    {t.reservation.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
