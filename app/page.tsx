"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Truck,
  Globe,
  Package,
  Users,
  CheckCircle,
  ArrowRight,
  Ship,
  Plane,
  Target,
  Award,
  Clock,
  Shield,
} from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert("Thank you for your message! We will get back to you within 24 hours.")
      setFormData({
        fullName: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        message: "",
      })
      setErrors({})
    } catch (error) {
      alert("There was an error sending your message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Truck className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">TRANSMARKT </span>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              SERVICES
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection("industries")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              INDUSTRIES
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              CONTACT
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
        <img
          src="/modern-automated-logistics-warehouse-with-robotic-.jpg"
          alt="Modern logistics operations"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Global Logistics & International Trade Solutions
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
              Seamless, Efficient, and Reliable <span className="text-primary">Supply Chain Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
              TRANSMARKT SOLUTIONS LTD is a logistics and international trade company committed to providing seamless,
              efficient, and reliable supply chain solutions. We specialize in the movement, storage, and coordination
              of goods for businesses of all sizes — from small enterprises to multinational corporations. Our mission
              is to simplify global trade and logistics through innovation, transparency, and operational excellence.
            </p>
            <p className="text-lg text-muted-foreground text-balance mb-10 max-w-2xl mx-auto">
              We connect manufacturers, suppliers, and buyers across continents, enabling smooth and secure exchange of
              goods and services worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" onClick={() => scrollToSection("contact")}>
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 bg-transparent"
                onClick={() => scrollToSection("services")}
              >
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">About TRANSMARKT SOLUTIONS LTD</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We operate across multiple business sectors including logistics, wholesale trade, and international
              commerce. Our comprehensive approach covers everything from freight transport by road to electronic
              equipment wholesale and specialized agent services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Freight Transport</h3>
              <p className="text-sm text-muted-foreground">
                Road freight transportation services across domestic and international routes
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Wholesale Trade</h3>
              <p className="text-sm text-muted-foreground">
                Non-specialized wholesale operations and electronic equipment distribution
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Agent Services</h3>
              <p className="text-sm text-muted-foreground">
                Professional agents involved in the sale of a variety of goods and services
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Global Reach</h3>
              <p className="text-sm text-muted-foreground">
                International operations connecting businesses across continents
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Core Activities & Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our comprehensive suite of logistics and trade services is designed to streamline your supply chain
              operations and facilitate seamless international commerce. From advanced freight solutions to strategic
              market entry support, we provide end-to-end services that drive business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Freight & Transportation Services</CardTitle>
                <CardDescription className="text-base">
                  Comprehensive logistics solutions powered by cutting-edge technology and extensive network coverage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">International Shipping</h4>
                      <p className="text-sm text-muted-foreground">
                        Global freight forwarding with customs clearance and documentation support
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">Domestic Logistics</h4>
                      <p className="text-sm text-muted-foreground">
                        Efficient domestic distribution networks and last-mile delivery solutions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">AI-Powered Optimization</h4>
                      <p className="text-sm text-muted-foreground">
                        Advanced route planning and load management using artificial intelligence for maximum efficiency
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Trade Consulting & Market Entry Support</CardTitle>
                <CardDescription className="text-base">
                  Strategic advisory services to help businesses navigate complex international markets and regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">Regulatory Compliance</h4>
                      <p className="text-sm text-muted-foreground">
                        Expert support with trade documentation, tariffs, taxes, and regulatory compliance across
                        multiple jurisdictions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">Risk Mitigation</h4>
                      <p className="text-sm text-muted-foreground">
                        Strategic partnerships with importers and exporters to reduce operational risks and increase
                        profitability
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium mb-1">Global Network</h4>
                      <p className="text-sm text-muted-foreground">
                        Identifying and connecting with reliable manufacturers, suppliers, and partners worldwide
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Industries We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our expertise spans across diverse industry sectors, providing specialized logistics and trade solutions
              tailored to meet the unique requirements of each market segment. We understand the specific challenges and
              opportunities within these industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Consumer Goods</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Fast-moving consumer goods, household products, and everyday essentials requiring efficient distribution
                networks and inventory management.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Retail & E-commerce</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Online retail fulfillment, omnichannel distribution, and last-mile delivery solutions for modern
                commerce platforms.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Industrial Equipment</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Heavy machinery, manufacturing equipment, and industrial components requiring specialized handling and
                transportation.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-3">Technology & Electronics</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                High-value electronics, telecommunications equipment, and technology products with specialized security
                and handling requirements.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-8">Mission & Values</h2>

              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="h-6 w-6 text-primary" />
                  <h3 className="text-2xl font-semibold">Our Mission</h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be a trusted, innovative, and reliable partner in global wholesale trade and logistics—delivering
                  value through efficient sourcing, strategic distribution, and dependable transport. We strive to
                  simplify complex international trade processes while maintaining the highest standards of service
                  excellence and operational integrity.
                </p>
              </div>

              <div className="flex items-center gap-3 mb-8">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-2xl font-semibold">Our Core Values</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Integrity</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      We build trust through transparency, honesty, and reliability in every business interaction. Our
                      commitment to ethical practices forms the foundation of all our client relationships.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Efficiency</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      We streamline processes to save our clients time and money through innovative solutions and
                      optimized workflows that eliminate unnecessary complexity and delays.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Partnership</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      We grow with our clients by focusing on long-term relationships built on mutual success and shared
                      objectives. Your growth is our priority.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Innovation</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      We adapt, improve, and invest in smarter ways to do business, leveraging cutting-edge technology
                      and industry best practices to stay ahead of market demands.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Responsibility</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      We care about the impact of our operations and strive for sustainability and ethical practices
                      that benefit our communities and environment for future generations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/modern-logistics-control-center-with-digital-scree.jpg"
                alt="Modern logistics control center"
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-lg shadow-lg border">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    <Ship className="h-8 w-8 text-primary" />
                    <Plane className="h-8 w-8 text-accent" />
                    <Truck className="h-8 w-8 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold">Global Network</p>
                    <p className="text-sm text-muted-foreground">Worldwide Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Why Work With Us?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experience the TRANSMARKT advantage in global logistics and trade. Our comprehensive approach combines
              industry expertise with innovative solutions to deliver exceptional results for your business.
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "End-to-End Supply Chain Solutions",
                description:
                  "Complete logistics management from sourcing to final delivery, ensuring seamless operations across your entire supply chain network.",
              },
              {
                title: "Extensive Product & Supplier Network",
                description:
                  "Access to a vast global network of trusted suppliers and manufacturers, providing you with diverse sourcing options and competitive advantages.",
              },
              {
                title: "Fast Turnaround & Delivery",
                description:
                  "Optimized processes and strategic partnerships enable rapid order processing and delivery times that keep your business moving forward.",
              },
              {
                title: "Competitive Pricing",
                description:
                  "Leveraging our scale and relationships to negotiate the best rates and pass savings directly to our clients without compromising quality.",
              },
              {
                title: "Customer-Centric Approach",
                description:
                  "Dedicated account management and personalized service tailored to your specific business needs and industry requirements.",
              },
            ].map((benefit, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Ready to optimize your supply chain and expand your global reach? Let's discuss your logistics needs and
              explore how TRANSMARKT SOLUTIONS can drive your business forward.
            </p>

            <Card className="text-left">
              <CardHeader>
                <CardTitle className="text-xl">Contact TRANSMARKT SOLUTIONS LTD</CardTitle>
                <CardDescription className="text-base">
                  Send us a message and we'll get back to you within 24 hours with a customized solution for your
                  business needs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit}>
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Full Name *</label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange("fullName", e.target.value)}
                          className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
                            errors.fullName ? "border-red-500" : "border-input"
                          }`}
                          placeholder="Your full name"
                        />
                        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Email Address *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
                            errors.email ? "border-red-500" : "border-input"
                          }`}
                          placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Company Name</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                          className="w-full px-4 py-3 border border-input rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                          placeholder="Your company name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Phone Number</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className="w-full px-4 py-3 border border-input rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                          placeholder="+44 (0) 123 456 7890"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Service Interest</label>
                      <select
                        value={formData.service}
                        onChange={(e) => handleInputChange("service", e.target.value)}
                        className="w-full px-4 py-3 border border-input rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option value="freight">Freight & Transportation</option>
                        <option value="consulting">Trade Consulting</option>
                        <option value="wholesale">Wholesale Trade</option>
                        <option value="other">Other Services</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Message *</label>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className={`w-full px-4 py-3 border rounded-md bg-background resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
                          errors.message ? "border-red-500" : "border-input"
                        }`}
                        placeholder="Tell us about your logistics needs, current challenges, and how we can help your business grow..."
                      />
                      {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                    </div>
                    <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message & Get Quote"}
                      {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      By submitting this form, you agree to our privacy policy and terms of service.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Truck className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">TRANSMARKT</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Global logistics and international trade solutions for businesses of all sizes. Connecting
                manufacturers, suppliers, and buyers across continents.
              </p>
              <p className="text-xs text-muted-foreground">
                UK Registered Business
                <br />
                Registered in England & Wales
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Our Services</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>Freight Transportation</li>
                <li>International Shipping</li>
                <li>Trade Consulting</li>
                <li>Supply Chain Solutions</li>
                <li>Market Entry Support</li>
                <li>Wholesale Operations</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Industries Served</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>Consumer Goods</li>
                <li>Retail & E-commerce</li>
                <li>Industrial Equipment</li>
                <li>Technology & Electronics</li>
                <li>Telecommunications</li>
                <li>Manufacturing</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company Information</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>Global Operations</li>
                <li>24/7 Customer Support</li>
                <li>Compliance & Certification</li>
                <li>Quality Assurance</li>
                <li>Sustainability Commitment</li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2024 TRANSMARKT SOLUTIONS LTD. All rights reserved. | Privacy Policy | Terms of Service | Cookie
              Policy
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
