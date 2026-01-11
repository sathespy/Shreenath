"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin, Phone } from "lucide-react"

const paanTypes = [
  {
    name: "Meetha Paan",
    subtitle: "Sweet Paan",
    description:
      "The most popular variety, treated almost like a dessert with rose preserve, coconut, and aromatic spices.",
    ingredients: [
      "Gulkand (Rose Preserve)",
      "Desiccated Coconut",
      "Sugar-coated Fennel",
      "Tutti Frutti",
      "Cardamom & Cloves",
    ],
    profile: "Very Sweet • Floral & Cooling",
    price: 40,
    image: "/beautiful-meetha-paan-sweet-betel-leaf-with-rose-p.jpg",
  },
  {
    name: "Sada Paan",
    subtitle: "Plain Paan",
    description:
      "Preferred by connoisseurs who enjoy the natural, astringent taste of the betel leaf in its purest form.",
    ingredients: ["Katha (Catechu)", "Chuna (Slaked Lime)", "Supari (Areca Nut)", "Cardamom"],
    profile: "Bitter/Astringent • Earthy",
    price: 25,
    image: "/traditional-sada-paan-plain-betel-leaf-simple.jpg",
  },
  {
    name: "Banarasi Paan",
    subtitle: "The Legendary",
    description:
      "Famous worldwide for its melt-in-the-mouth quality and sophisticated preparation with premium ingredients.",
    ingredients: ["Maghai Leaf", "Kimam Extract", "Saffron Chutney", "Rose Water", "Premium Spices"],
    profile: "Sophisticated/Rich • Aromatic & Soft",
    price: 60,
    image: "/luxury-banarasi-paan-with-saffron-premium-betel.jpg",
  },
  {
    name: "Fire Paan",
    subtitle: "Agni Paan",
    description: "A modern viral sensation where the paan is literally set on fire before being placed in your mouth!",
    ingredients: ["Cloves", "Dry Spices", "Camphor Extract", "Ice/Menthol", "Fire Magic"],
    profile: "Theatrical • Hot & Cool Sensation",
    price: 80,
    image: "/fire-paan-flaming-betel-leaf-spectacular.jpg",
  },
  {
    name: "Chocolate Paan",
    subtitle: "Fusion Delight",
    description: "A fusion version popular with younger generations, combining traditional paan with rich chocolate.",
    ingredients: ["Chocolate Ganache", "Chocolate Chips", "Cocoa Powder", "Walnuts", "Cashews"],
    profile: "Dessert-like • Creamy & Sweet",
    price: 50,
    image: "/chocolate-paan-betel-leaf-with-chocolate-fusion.jpg",
  },
  {
    name: "Tambul",
    subtitle: "Northeast Style",
    description: "A raw, potent version from Northeastern India, often served as a sign of respect and hospitality.",
    ingredients: ["Raw Areca Nut", "Fresh Ginger", "Strong Slaked Lime", "Traditional Spices"],
    profile: "Potent • Strong & Earthy",
    price: 35,
    image: "/traditional-tambul-paan-northeast-style-betel.jpg",
  },
]

export default function PaanShop() {
  const handleOrder = (paanName: string, price: number) => {
    const message = `Hi, I would like to order *${paanName}* (₹${price}). Please confirm availability.`
    const whatsappUrl = `https://wa.me/919356561052?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/elegant-betel-leaves-pattern-dark-background.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="font-serif text-6xl md:text-8xl mb-6 text-balance text-primary-foreground">
            Shreenath Paan Shop
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 text-balance">
            An ancient tradition, crafted with premium excellence
          </p>
          <p className="text-base md:text-lg text-muted-foreground/80 mb-8">
            Experience the art of paan — where heritage meets luxury
          </p>
          <Button
            size="lg"
            className="text-lg px-8 py-6"
            onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore Our Collection
          </Button>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 px-4 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl mb-4 text-balance">Our Premium Selection</h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto text-balance">
              Each paan is crafted with precision, using only the finest ingredients to deliver an unforgettable
              experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paanTypes.map((paan, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300 bg-card">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={paan.image || "/placeholder.svg"}
                    alt={paan.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-semibold text-sm shadow-lg">
                    ₹{paan.price}
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3">
                    <h3 className="font-serif text-xl mb-0.5">{paan.name}</h3>
                    <p className="text-xs text-muted-foreground">{paan.subtitle}</p>
                  </div>

                  <p className="text-sm text-foreground/75 mb-3 leading-relaxed line-clamp-2">{paan.description}</p>

                  <div className="mb-3">
                    <p className="text-xs font-semibold text-muted-foreground mb-1.5">KEY INGREDIENTS</p>
                    <div className="flex flex-wrap gap-1.5">
                      {paan.ingredients.slice(0, 3).map((ingredient, i) => (
                        <span key={i} className="text-xs bg-muted px-2 py-0.5 rounded">
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3 pb-3 border-b border-border">
                    <p className="text-xs text-muted-foreground italic">{paan.profile}</p>
                  </div>

                  <Button size="sm" className="w-full" onClick={() => handleOrder(paan.name, paan.price)}>
                    Order on WhatsApp
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-muted/40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6 text-balance">The Art of Paan</h2>
          <p className="text-base text-foreground/80 leading-relaxed text-pretty">
            Paan (betel leaf) is an ancient Indian tradition that serves as both a palate cleanser and a digestive aid.
            While the base is almost always the betel leaf and slaked lime (chuna), the fillings vary wildly depending
            on regional tastes and personal preferences. At Shreenath Paan Shop, we honor this centuries-old tradition
            while bringing it into the modern age with premium ingredients and innovative preparations.
          </p>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl mb-3">Visit Us</h2>
            <p className="text-base text-muted-foreground">Experience the tradition in person</p>
          </div>

          <Card className="p-6 text-center bg-card">
            <div className="flex flex-col items-center gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold mb-1">Shreenath Paan Shop</p>
                  <p className="text-sm text-muted-foreground">
                    Opposite to Bharat Jyoti Bus Stop
                    <br />
                    Bibwewadi, Pune 411037
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a
                  href="tel:+919356561052"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  +91 93565 61052
                </a>
              </div>

              <Button
                size="default"
                className="mt-2"
                onClick={() =>
                  window.open(
                    "https://wa.me/919356561052?text=Hello! I would like to know more about your paan varieties.",
                    "_blank",
                  )
                }
              >
                Connect on WhatsApp
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-border bg-secondary/20">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-2">© {new Date().getFullYear()} Shreenath Paan Shop. All rights reserved.</p>
          <p>Crafted with tradition, served with excellence</p>
        </div>
      </footer>
    </div>
  )
}
