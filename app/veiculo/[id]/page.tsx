'use client'

import { useEffect, use } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Heart,
  Scale,
  Share2,
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Gauge,
  Fuel,
  Settings,
  Palette,
  Car,
  Zap,
  Check,
  AlertCircle,
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { vehicles, sources } from '@/lib/mock-data'
import { useFavoritesStore, useCompareStore, useRecentlyViewedStore } from '@/lib/store'
import { formatPrice, formatMileage, formatRelativeDate } from '@/lib/format'
import { VehicleCard } from '@/components/vehicle/vehicle-card'
import { useState } from 'react'

interface VehiclePageProps {
  params: Promise<{ id: string }>
}

export default function VehiclePage({ params }: VehiclePageProps) {
  const resolvedParams = use(params)
  const vehicle = vehicles.find((v) => v.id === resolvedParams.id)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const { isFavorite, toggleFavorite } = useFavoritesStore()
  const { isInCompare, addToCompare, removeFromCompare, compareList } = useCompareStore()
  const { addToRecentlyViewed } = useRecentlyViewedStore()

  useEffect(() => {
    if (vehicle) {
      addToRecentlyViewed(vehicle.id)
    }
  }, [vehicle, addToRecentlyViewed])

  if (!vehicle) {
    notFound()
  }

  const favorite = isFavorite(vehicle.id)
  const inCompare = isInCompare(vehicle.id)
  const source = sources.find((s) => s.id === vehicle.source)

  const similarVehicles = vehicles
    .filter((v) => v.id !== vehicle.id && (v.brand === vehicle.brand || v.bodyType === vehicle.bodyType))
    .slice(0, 3)

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? vehicle.images.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1))
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: vehicle.title,
        text: `Confira este ${vehicle.brand} ${vehicle.model} no Buscarro!`,
        url: window.location.href,
      })
    } else {
      await navigator.clipboard.writeText(window.location.href)
      alert('Link copiado!')
    }
  }

  const handleCompareClick = () => {
    if (inCompare) {
      removeFromCompare(vehicle.id)
    } else if (compareList.length < 4) {
      addToCompare(vehicle.id)
    }
  }

  const specs = [
    { icon: Calendar, label: 'Ano', value: `${vehicle.year}/${vehicle.yearModel}` },
    { icon: Gauge, label: 'Quilometragem', value: formatMileage(vehicle.mileage) },
    { icon: Fuel, label: 'Combustível', value: vehicle.fuel },
    { icon: Settings, label: 'Câmbio', value: vehicle.transmission },
    { icon: Car, label: 'Carroceria', value: vehicle.bodyType },
    { icon: Palette, label: 'Cor', value: vehicle.color },
    { icon: Zap, label: 'Potência', value: vehicle.power },
    { icon: Settings, label: 'Motor', value: vehicle.engineSize },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-muted-foreground hover:text-primary">
                Início
              </Link>
              <span className="text-muted-foreground">/</span>
              <Link href="/buscar" className="text-muted-foreground hover:text-primary">
                Buscar
              </Link>
              <span className="text-muted-foreground">/</span>
              <Link href={`/buscar?brand=${vehicle.brand}`} className="text-muted-foreground hover:text-primary">
                {vehicle.brand}
              </Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground font-medium">{vehicle.model}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Images & Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted">
                  <Image
                    src={vehicle.images[currentImageIndex]}
                    alt={`${vehicle.title} - Imagem ${currentImageIndex + 1}`}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />

                  {/* Navigation Arrows */}
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-sm text-sm font-medium">
                    {currentImageIndex + 1} / {vehicle.images.length}
                  </div>

                  {/* Source Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm">
                      {source?.name}
                    </Badge>
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                  {vehicle.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 ${
                        index === currentImageIndex
                          ? 'ring-2 ring-primary'
                          : 'opacity-70 hover:opacity-100'
                      } transition-all`}
                    >
                      <Image
                        src={image}
                        alt={`Miniatura ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Tabs defaultValue="specs" className="w-full">
                  <TabsList className="w-full justify-start border-b bg-transparent h-auto p-0 rounded-none">
                    <TabsTrigger
                      value="specs"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                    >
                      Especificações
                    </TabsTrigger>
                    <TabsTrigger
                      value="features"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                    >
                      Opcionais
                    </TabsTrigger>
                    <TabsTrigger
                      value="description"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                    >
                      Descrição
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="specs" className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="bg-muted/50 rounded-xl p-4 text-center"
                        >
                          <spec.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                          <p className="text-xs text-muted-foreground mb-1">{spec.label}</p>
                          <p className="font-semibold">{spec.value}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="features" className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {vehicle.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-sm"
                        >
                          <Check className="w-4 h-4 text-accent shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="description" className="pt-6">
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {vehicle.description}
                    </p>
                  </TabsContent>
                </Tabs>
              </motion.div>
            </div>

            {/* Right Column - Price & Contact */}
            <div className="space-y-6">
              {/* Price Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="shadow-lg border-0">
                  <CardContent className="p-6">
                    {/* Title */}
                    <div className="mb-4">
                      <h1 className="text-2xl font-bold text-foreground">
                        {vehicle.brand} {vehicle.model}
                      </h1>
                      <p className="text-muted-foreground">{vehicle.version}</p>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <p className="text-3xl font-extrabold text-primary">
                        {formatPrice(vehicle.price)}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {vehicle.isNew && (
                        <Badge className="bg-accent text-accent-foreground">0 km</Badge>
                      )}
                      {vehicle.hasIpvaPaid && (
                        <Badge variant="secondary">IPVA Pago</Badge>
                      )}
                      {vehicle.hasWarranty && (
                        <Badge variant="secondary">Garantia</Badge>
                      )}
                      {vehicle.acceptsExchange && (
                        <Badge variant="secondary">Aceita troca</Badge>
                      )}
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-muted-foreground mb-6">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {vehicle.location.city}, {vehicle.location.state}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mb-4">
                      <Button
                        variant="outline"
                        className={`flex-1 ${favorite ? 'text-red-500 border-red-200 bg-red-50' : ''}`}
                        onClick={() => toggleFavorite(vehicle.id)}
                      >
                        <Heart className={`w-4 h-4 mr-2 ${favorite ? 'fill-current' : ''}`} />
                        {favorite ? 'Salvo' : 'Salvar'}
                      </Button>
                      <Button
                        variant="outline"
                        className={`flex-1 ${inCompare ? 'text-accent border-accent/30 bg-accent/10' : ''}`}
                        onClick={handleCompareClick}
                      >
                        <Scale className="w-4 h-4 mr-2" />
                        {inCompare ? 'Comparando' : 'Comparar'}
                      </Button>
                      <Button variant="outline" size="icon" onClick={handleShare}>
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Contact Buttons */}
                    <div className="space-y-3">
                      {vehicle.seller.whatsapp && (
                        <Button className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white" asChild>
                          <a
                            href={`https://wa.me/${vehicle.seller.whatsapp}?text=Olá! Vi seu anúncio do ${vehicle.brand} ${vehicle.model} no Buscarro e gostaria de mais informações.`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Chamar no WhatsApp
                          </a>
                        </Button>
                      )}
                      {vehicle.seller.phone && (
                        <Button variant="outline" className="w-full" asChild>
                          <a href={`tel:${vehicle.seller.phone}`}>
                            <Phone className="w-4 h-4 mr-2" />
                            {vehicle.seller.phone}
                          </a>
                        </Button>
                      )}
                      <Button variant="outline" className="w-full" asChild>
                        <a href={vehicle.sourceUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Ver no {source?.name}
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Seller Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Vendedor</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">
                          {vehicle.seller.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold">{vehicle.seller.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {vehicle.seller.type === 'loja' ? 'Loja' : 'Particular'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Alert Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-primary-light border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-primary shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-primary-dark">
                          Dica de segurança
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Nunca faça pagamentos antecipados. Sempre veja o veículo
                          pessoalmente antes de fechar negócio.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Published Info */}
              <p className="text-xs text-muted-foreground text-center">
                Anúncio publicado {formatRelativeDate(vehicle.createdAt)}
              </p>
            </div>
          </div>

          {/* Similar Vehicles */}
          {similarVehicles.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Veículos similares</h2>
                <Link
                  href={`/buscar?brand=${vehicle.brand}`}
                  className="text-primary font-medium hover:underline"
                >
                  Ver mais
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarVehicles.map((v, index) => (
                  <VehicleCard key={v.id} vehicle={v} index={index} />
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
