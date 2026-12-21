import { useState, useEffect, useRef, useCallback } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ScrollStory from '../components/ScrollStory'
import { useToast } from '../context/ToastContext'
import { useSEO } from '../hooks/useSEO'
import { useFuelPrices } from '../context/FuelPriceContext'
import { FUEL_PRICES } from '../data/fuelPrices'
import { checkOfficeHours, isOrderGateBypassed, setTestBypass } from '../utils/officeHours'
import {
  captureFuelVolumeSelected,
  captureOrderCtaClick,
  captureOrderPageViewed,
  captureOrderRequestSubmitted,
  captureOrderSuccess,
  captureRefuelTargetSelected,
  captureSelectFuelType,
  captureAddressSubmit,
  captureContactSubmit,
  captureOrderReview,
  captureOrderSubmitError,
} from '../analytics/posthog'
import { GOOGLE_REVIEW_ENABLED, GOOGLE_REVIEW_URL, REVIEW_PROMPT } from '../data/reviewConfig'
import PageDeepDive from '../components/PageDeepDive'
import { ORDER_DEEP_DIVE } from '../data/pageDeepDives'

const FUEL_DISPLAY = {
  petrol: 'Petrol',
  diesel: 'Diesel',
  highOctane: 'High-Octane',
  lpg: 'LPG Gas',
  water: 'Water Tanker',
}

const FUEL_ICONS = {
  petrol: 'fa-gas-pump',
  diesel: 'fa-truck-droplet',
  highOctane: 'fa-bolt-lightning',
  lpg: 'fa-fire-burner',
  water: 'fa-droplet',
}

export const FUEL_IMAGES = {
  petrol: '/images/Petrol.webp',
  diesel: '/images/Diesel.webp',
  highOctane: '/images/High-Octane.webp',
}

export const DELIVERY_APPLICATION_CONFIG = {
  car: {
    id: 'car',
    label: 'Car / Sedan / SUV',
    shortLabel: 'Car / SUV',
    icon: 'fa-car-side',
    image: '/images/Car.webp',
    placeholder: 'Vehicle plate (e.g. LEA-2024)',
    fieldLabel: 'Vehicle Registration / Number Plate'
  },
  bike: {
    id: 'bike',
    label: 'Motorbike / Scooter',
    shortLabel: 'Motorbike',
    icon: 'fa-motorcycle',
    image: '/images/Motorbike.webp',
    placeholder: 'Bike plate (e.g. LEM-5678)',
    fieldLabel: 'Motorbike Plate / Registration'
  },
  generator: {
    id: 'generator',
    label: 'Standby Generator',
    shortLabel: 'Generator',
    icon: 'fa-charging-station',
    image: '/images/Generator.webp',
    placeholder: 'Generator capacity/model (e.g. 25kVA Perkins)',
    fieldLabel: 'Generator Make & Capacity'
  },
  machinery: {
    id: 'machinery',
    label: 'Commercial Machinery',
    shortLabel: 'Machinery',
    icon: 'fa-tractor',
    image: '/images/Machinery.webp',
    placeholder: 'Equipment make/unit (e.g. CAT Excavator)',
    fieldLabel: 'Machinery Model / Unit ID'
  }
}

export const INSTANT_PAYMENT_METHODS = [
  {
    name: 'JazzCash',
    img: '/images/JazzCash.webp',
    bg: '#fee2e2',
    color: '#b91c1c',
    border: '#fca5a5'
  },
  {
    name: 'Easypaisa',
    img: '/images/Easypaisa.webp',
    bg: '#dcfce7',
    color: '#15803d',
    border: '#86efac'
  },
  {
    name: 'NayaPay',
    img: '/images/Naypay.webp',
    bg: '#ffedd5',
    color: '#c2410c',
    border: '#fdba74'
  },
  {
    name: 'SadaPay',
    img: '/images/SadaPay.webp',
    bg: '#ffe4e6',
    color: '#be123c',
    border: '#fecdd3'
  },
  {
    name: 'Raast / Bank',
    img: '/images/Bank.webp',
    bg: '#f1f5f9',
    color: '#334155',
    border: '#cbd5e1'
  },
  {
    name: 'Mashreq',
    img: '/images/Mashreq.webp',
    bg: '#fef3c7',
    color: '#b45309',
    border: '#fde68a'
  }
]

export default function OrderPage() {
  useSEO({
    title: 'Order Petrol or Diesel Online in Lahore | 45-Min Delivery',
    description: 'Order 5–15 L of Euro-V petrol, High-Octane 97 or diesel to your door in Lahore. Rs. 300–400 fee, 45-minute dispatch, COD or online, metered invoice.',
    keywords: [
      'emergency petrol delivery near me', 'petrol price today lahore', 'fuel delivery charges calculator', 'car out of fuel roadside',
'can i buy petrol online', 'can you buy petrol online', 'how to buy petrol online',
      'can i order petrol online', 'how to book petrol online', 'how to order fuel online',
      'how to order petrol', 'how to order petrol online near me', 'how can i get petrol online',
      'order fuel online Lahore', 'book petrol delivery Lahore', 'order diesel Lahore', 'online fuel ordering Lahore',
      'doorstep petrol delivery booking', 'generator diesel order', 'petrol cash on delivery Lahore', 'Zyphuel fuel booking',
      'order petrol online near me', 'buy petrol online Lahore', 'fuel home delivery near me',
      'doorstep fuel delivery cost', 'can I buy petrol online in Pakistan', '24/7 fuel delivery Lahore'
    ],
    url: 'https://zyphuel.netlify.app/order/',
    canonicalPath: '/order/',
    type: 'website',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "OrderAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://zyphuel.netlify.app/order/",
            "actionPlatform": [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform"
            ]
          },
          "object": {
            "@type": "DeliveryService",
            "name": "Zyphuel Mobile Refueling - Diesel & Petrol Delivery",
            "serviceType": "On-Demand Doorstep Fuel Delivery",
            "description": "On-demand doorstep fuel delivery in Lahore with certified digital flow-meter calibration. Super petrol, high-octane 97, and Euro-V diesel.",
            "image": "https://zyphuel.netlify.app/images/tank.webp",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Zyphuel",
              "url": "https://zyphuel.netlify.app"
            },
            "areaServed": {
              "@type": "City",
              "name": "Lahore"
            }
          },
          "agent": {
            "@type": "LocalBusiness",
            "name": "Zyphuel",
            "url": "https://zyphuel.netlify.app"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://zyphuel.netlify.app/order#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How can I order diesel or petrol online in Lahore?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Choose your required fuel category (Super Petrol, Euro-V Diesel, or High-Octane 97), select your refueling target application (Car, Bike, Generator, or Machinery), set your quantity (5L to 15L Max), enter your delivery address in Lahore, and select your delivery speed. Our dispatcher routes the nearest certified bowser to your location."
              }
            },
            {
              "@type": "Question",
              "name": "What is the minimum quantity for doorstep diesel delivery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Doorstep fuel delivery is strictly available from 5 Litres minimum up to 15 Litres maximum per order, dispensed with calibrated 0.01L digital flow meters."
              }
            },
            {
              "@type": "Question",
              "name": "Is Cash on Delivery (COD) supported?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Cash on Delivery (COD) is supported for domestic orders from 5 to 10 liters of fuel. If you do not have cash, instant on-spot Online Payments payments via JazzCash, Easypaisa, NayaPay, and Raast are also accepted. Orders above 10 Litres require advance payment for safety compliance."
              }
            },
            {
              "@type": "Question",
              "name": "Are Zyphuel fuel supplies OGRA certified and Euro-V compliant?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "100% of Zyphuel fuel supplies are sourced from licensed primary oil marketing depots, strictly compliant with official OGRA regulations and Euro-V environmental standards."
              }
            },
            {
              "@type": "Question",
              "name": "How long does Zyphuel take to deliver fuel in Lahore?",
              "acceptedAnswer": {
                "@type": "Answer",
                                 "text": "Every doorstep dispatch arrives within 45 minutes anywhere in covered Lahore areas. There is a single delivery speed — no priority tier and no express surcharge. A live countdown runs from order confirmation. Desk support hours: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM."
              }
            },
            {
              "@type": "Question",
              "name": "Can I order fuel for a standby generator or commercial machinery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Choose one of four refueling targets — Car/Sedan/SUV, Motorbike/Scooter, Standby Generator, or Commercial Machinery. Doorstep orders cover 5–15 litres; larger generator or commercial requirements beyond 15 litres are supplied through scheduled B2B bowsers via our corporate desk."
              }
            }
          ]
        }
      ]
    }
  })

  const pageRef = useScrollReveal()
  const { showToast } = useToast()
  const location = useLocation()
  const isSubmittingRef = useRef(false)
  const truckBtnRef = useRef(null)

  // Form state
  const [orderFuel, setOrderFuel] = useState(true)
  const [selectedFuelType, setSelectedFuelType] = useState(() => {
    if (location.state && location.state.fuelType && ['petrol', 'diesel', 'highOctane'].includes(location.state.fuelType)) {
      return location.state.fuelType
    }
    return 'petrol'
  })
  const [fuelQty, setFuelQty] = useState(() => {
    if (location.state && location.state.qty && ['petrol', 'diesel', 'highOctane'].includes(location.state.fuelType)) {
      const q = Number(location.state.qty)
      return Math.min(15, Math.max(5, q || 5))
    }
    return 5
  })

  const [orderGas, setOrderGas] = useState(false)
  const [gasQty, setGasQty] = useState(5) // Default 5 Kg

  const [orderWater, setOrderWater] = useState(false)
  const [waterQty, setWaterQty] = useState(10) // Default 10 Gallons

  // Refueling Delivery Application / Target Asset (Car, Bike, Generator, Machinery)
  const [deliveryApplication, setDeliveryApplication] = useState('car')
  const [assetIdentifier, setAssetIdentifier] = useState('')

  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const { prices: livePrices, basePrices: liveBasePrices, pumpMarkup = 5.00 } = useFuelPrices()
  const [prices, setPrices] = useState({ ...livePrices })
  const [basePrices, setBasePrices] = useState(liveBasePrices ? { ...liveBasePrices } : null)

  useEffect(() => {
    setPrices(livePrices)
    if (liveBasePrices) setBasePrices(liveBasePrices)
  }, [livePrices, liveBasePrices])

  // Error state
  const [errors, setErrors] = useState({})

  // Tracker modal
  const [trackerOpen, setTrackerOpen] = useState(false)
  const [trackerOrderId, setTrackerOrderId] = useState('')
  const [generatedWaUrl, setGeneratedWaUrl] = useState('')

  // Active Order Persistence
  const [activeOrder, setActiveOrder] = useState(null)
  const [verifiedOrderParam, setVerifiedOrderParam] = useState(null)

  // Image Magnifier Lightbox state
  const [magnifiedImage, setMagnifiedImage] = useState(null)

  // Interactive On-Cursor Floating Image Magnifier state
  const [hoverPreview, setHoverPreview] = useState(null)

  const getFloatingPreviewCoords = (x, y) => {
    if (typeof window === 'undefined') return { left: (x || 0) + 20, top: (y || 0) + 20 }
    const previewWidth = 240
    const previewHeight = 230
    let left = (x || 0) + 20
    let top = (y || 0) + 20

    if ((x || 0) + previewWidth + 30 > window.innerWidth) {
      left = Math.max(12, (x || 0) - previewWidth - 20)
    }
    if ((y || 0) + previewHeight + 30 > window.innerHeight) {
      top = Math.max(12, (y || 0) - previewHeight - 20)
    }

    return { left, top }
  }

  const handleImageMouseEnter = (src, title, subtitle, e) => {
    if (!src) return
    const x = e ? e.clientX : 0
    const y = e ? e.clientY : 0
    setHoverPreview({ src, title, subtitle, x, y })
  }

  const handleImageMouseMove = (e) => {
    if (!e) return
    setHoverPreview(prev => (prev ? { ...prev, x: e.clientX, y: e.clientY } : null))
  }

  const handleImageMouseLeave = () => {
    setHoverPreview(null)
  }

  const triggerFullMagnify = (src, title, subtitle, e) => {
    if (e) {
      e.stopPropagation()
    }
    setHoverPreview(null)
    setMagnifiedImage({ src, title, subtitle })
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMagnifiedImage(null)
        setHoverPreview(null)
      }
    }
    if (magnifiedImage || hoverPreview) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [magnifiedImage, hoverPreview])

  // SSR-safe baseline office status to guarantee deterministic initial render
  const [officeStatus, setOfficeStatus] = useState(() => ({
    isOpen: true,
    canCompleteOrder: true,
    isNightCutoffActive: false,
    rawNightCutoff: false,
    isBypassed: false,
    nextOrderReopen: 'Tomorrow at 8:00 AM PKT',
    isOfficeOpen: true,
    day: '',
    hour: 12,
    minute: 0,
    timeInMinutes: 720,
    currentTime: '',
    currentDateTimeStr: '',
    todaySchedule: '',
    nextOpening: '',
    mismatchMessage: ''
  }))

  // Synchronize with live Lahore time immediately on mount and periodically
  useEffect(() => {
    setOfficeStatus(checkOfficeHours())
    const interval = setInterval(() => {
      setOfficeStatus(checkOfficeHours())
    }, 10000)
    return () => clearInterval(interval)
  }, [location.search])

  // Listen for QR code verification scan URL (?verify=ZYP-XXXXXX or ?order=ZYP-XXXXXX)
  useEffect(() => {
    try {
      if (location.search) {
        const params = new URLSearchParams(location.search)
        const v = params.get('verify') || params.get('order')
        if (v) {
          setVerifiedOrderParam(v.trim().toUpperCase())
        }
      }
    } catch (e) { }
  }, [location.search])

  // Dynamically load GSAP for truck button animation on-demand (performance optimization)
  useEffect(() => {
    if (!window.gsap && typeof document !== 'undefined') {
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  // Computed summary
  const fuelRate = prices[selectedFuelType]
  const fuelCost = orderFuel ? (fuelRate * fuelQty) : 0
  const gasRate = prices.lpg
  const gasCost = orderGas ? (gasRate * gasQty) : 0
  const waterRate = prices.water // Flat Rs. 100.00 per Gallon
  const waterCost = orderWater ? (waterRate * waterQty) : 0

  const baseCost = fuelCost + gasCost + waterCost

  // Delivery Charges:
  // 5L–10L: Fixed Rs. 300.00 standard nominal fee.
  // 11L–15L (Max Capacity): Scaled strictly between Rs. 300.00 and Rs. 400.00 (+Rs. 20/L step).
  const getDeliveryFee = (qty) => {
    if (qty <= 10) return 300
    const dynamicFees = {
      11: 320,
      12: 340,
      13: 360,
      14: 380,
      15: 400
    }
    return dynamicFees[qty] || (300 + (qty - 10) * 20)
  }

  const standardFee = (orderFuel || orderGas || orderWater)
    ? getDeliveryFee(fuelQty)
    : 0
  const deliveryFee = standardFee
  const total = baseCost + deliveryFee

  // COD is enabled for small orders
  const isCodEligible = (!orderFuel || fuelQty <= 10) && (!orderGas || gasQty <= 10) && (!orderWater || waterQty <= 20)

  const fmt = (n) => `Rs. ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  // Welcome toast from localStorage
  useEffect(() => {
    const lastOrder = localStorage.getItem('zyphuel_last_order')
    if (lastOrder) {
      const parsed = JSON.parse(lastOrder)
      showToast(`Welcome back, ${parsed.name}! Form pre-filled from your last visit.`, 'welcome')
      setName(parsed.name || '')
      setPhone(parsed.phone || '')
      setEmail(parsed.email || '')
      setAddress(parsed.address || '')

      setOrderFuel(true)
      setOrderGas(false)
      setOrderWater(false)

      if (parsed.fuelType) {
        if (parsed.fuelType === 'lpg' || parsed.fuelType === 'water') {
          setSelectedFuelType('petrol')
          setFuelQty(5)
          showToast(`Gas Delivery & Water Refill are currently unavailable. Switched to Fuel Delivery.`, 'warning')
        } else {
          setSelectedFuelType(parsed.fuelType)
          setFuelQty(Math.min(15, Math.max(5, Number(parsed.quantity) || 5)))
        }
      }

      if (parsed.selectedFuelType && ['petrol', 'diesel', 'highOctane'].includes(parsed.selectedFuelType)) {
        setSelectedFuelType(parsed.selectedFuelType)
      }
      if (parsed.deliveryApplication && DELIVERY_APPLICATION_CONFIG[parsed.deliveryApplication]) {
        setDeliveryApplication(parsed.deliveryApplication)
      }
      if (parsed.assetIdentifier) {
        setAssetIdentifier(parsed.assetIdentifier)
      }
      if (parsed.fuelQty) setFuelQty(Math.min(15, Math.max(5, Number(parsed.fuelQty) || 5)))
    }
  }, []) // eslint-disable-line

  // Product analytics funnel entry (no-op unless analytics is configured and consent granted)
  useEffect(() => {
    captureOrderPageViewed({
      entry_source: location.state && location.state.fuelType ? 'fuel_deeplink' : 'direct'
    })
  }, [])

  // Restore Active Order from localStorage
  useEffect(() => {
    try {
      const storedActive = localStorage.getItem('zyphuel_active_order')
      if (storedActive) {
        const order = JSON.parse(storedActive)
        setActiveOrder(order)
        if (order.waUrl) setGeneratedWaUrl(order.waUrl)
        setTrackerOrderId(`ORDER #${order.orderId}`)
      }
    } catch (e) {
      console.warn('Could not restore zyphuel_active_order:', e)
    }
  }, [])

  // Quantity sync helpers (Increments default +1 unit, minimum fuel 5L, maximum fuel 15L)
  const syncFuelQty = (val, selectionSource = 'input') => {
    let v = parseInt(val) || 0
    if (v < 5) v = 5
    if (v > 15) v = 15
    setFuelQty(v)
    captureFuelVolumeSelected({
      fuel_grade: selectedFuelType,
      volume_litres: v,
      selection_source: selectionSource
    })
  }

  const syncGasQty = (val) => {
    let v = parseInt(val) || 0
    if (v < 1) v = 1
    if (v > 200) v = 200
    setGasQty(v)
  }

  const syncWaterQty = (val) => {
    let v = parseInt(val) || 0
    if (v < 1) v = 1
    if (v > 500) v = 500
    setWaterQty(v)
  }

  // Validation
  const validateForm = () => {
    const newErrors = {}
    if (!orderFuel && !orderGas && !orderWater) {
      newErrors.items = 'Please select at least one item category to order.'
    }
    if (address.trim().length < 15) newErrors.address = 'Please provide a valid delivery address in Lahore.'
    if (name.trim().length < 3) newErrors.name = 'Full name is required.'
    const pRegex = /^((\+92)|(0092))?-?3[0-9]{2}-?[0-9]{7}$|^03[0-9]{2}-?[0-9]{7}$/
    if (!pRegex.test(phone.trim())) newErrors.phone = 'Use format: +92-3XX-XXXXXXX or 03XX-XXXXXXX.'
    const eRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!eRegex.test(email.trim())) newErrors.email = 'Provide a valid email address.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Address submitted: fires when delivery address is provided (step 04)
  const onAddressSubmit = () => {
    try { captureAddressSubmit({ fuel_grade: selectedFuelType, refuel_target: deliveryApplication, volume_litres: fuelQty }) } catch {}
  }

  // Contact submitted: fires when contact info is provided (step 05)
  const onContactSubmit = () => {
    try { captureContactSubmit({ fuel_grade: selectedFuelType, refuel_target: deliveryApplication, volume_litres: fuelQty }) } catch {}
  }

  // Order review: fires before submission when all steps are complete
  const onOrderReview = () => {
    try { captureOrderReview({ fuel_grade: selectedFuelType, refuel_target: deliveryApplication, volume_litres: fuelQty, delivery_fee_pkr: deliveryFee, total_pkr: total, payment_option: isCodEligible ? 'cod' : 'online' }) } catch {}
  }

  // Order submit error: fires when validation fails
  const onOrderSubmitError = (errors) => {
    try { captureOrderSubmitError({ fuel_grade: selectedFuelType, refuel_target: deliveryApplication, volume_litres: fuelQty, error_code: errors ? 'validation' : 'unknown' }) } catch {}
  }

  // Tracker modal & WhatsApp Redirect
  const startTracking = (orderName, isAdditional = false) => {
    const id = 'ZYP-' + Math.floor(100000 + Math.random() * 900000)
    setTrackerOrderId(`ORDER #${id}`)

    const now = new Date()
    const orderTimeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
    const orderDateStr = now.toLocaleDateString('en-PK', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
    const fullOrderDateTime = `${orderDateStr}, ${orderTimeStr}`

    const appConfig = DELIVERY_APPLICATION_CONFIG[deliveryApplication] || DELIVERY_APPLICATION_CONFIG.car
    const appLabel = `${appConfig.shortLabel}${assetIdentifier ? ` (${assetIdentifier})` : ''}`

    const itemsList = [
      `${fuelQty}L of ${FUEL_DISPLAY[selectedFuelType]} for ${appLabel} (@ Rs. ${fuelRate.toFixed(2)}/L = Rs. ${fuelCost.toLocaleString()})`
    ]
    const itemsDesc = itemsList.join(' + ')

    // Build structured WhatsApp dispatch message with order placed time
    const waLines = [
      `⚡ *NEW ZYPHUEL ORDER - #${id}*`,
      `--------------------------------`,
      `🕒 *Order Time:* ${fullOrderDateTime}`,
      `👤 *Customer Name:* ${orderName || name || 'Valued Customer'}`,
      `📞 *Phone Number:* ${phone || 'Not provided'}`,
      `📧 *Email:* ${email || 'Not provided'}`,
      `📍 *Delivery Address:* ${address}`,
      `🎯 *Refueling Target:* ${appConfig.label}${assetIdentifier ? ` (${assetIdentifier})` : ''}`,
      notes ? `📝 *Special Instructions:* ${notes}` : null,
      `🚀 *Dispatch Speed:* ${fuelQty > 10 ? 'Dynamic Demand Dispatch' : 'Standard Doorstep Dispatch'}`,
      `💳 *Payment Method:* ${isCodEligible ? 'Cash on Delivery (COD) / Instant Wallet (JazzCash, Easypaisa, NayaPay)' : 'Advance Digital Payment (JazzCash, Easypaisa, NayaPay, Bank)'}`,
      ``,
      `📦 *Items Ordered:*`,
      ...itemsList.map(item => `  • ${item}`),
      ``,
      `💵 *Subtotal:* Rs. ${baseCost.toLocaleString()}`,
      `🚚 *Delivery Charges:* Rs. ${deliveryFee}`,
      `💰 *TOTAL BILL:* Rs. ${total.toLocaleString()}`,
      `--------------------------------`,
      `📍 *Central Dispatch:* Lahore Hub #01, Pakistan`,
      `Please confirm fleet dispatch for my order.`
    ].filter(line => line !== null).join('\n')

    const waUrl = `https://wa.me/923230112464?text=${encodeURIComponent(waLines)}`
    setGeneratedWaUrl(waUrl)

    // Immutable invoice snapshot: the confirmation card can download the PDF even
    // after the form state is reset or the page is reloaded.
    const invoiceItems = []
    if (orderFuel) {
      invoiceItems.push({
        title: `${FUEL_DISPLAY[selectedFuelType]} — ${appLabel}`,
        detail: 'Calibrated digital flow-meter refueling • Sealed OGRA Euro-V depot batch',
        qty: `${fuelQty} L`,
        rate: fuelRate.toFixed(2),
        cost: fuelCost
      })
    }
    if (orderGas) {
      invoiceItems.push({
        title: 'LPG Gas Cylinder Refill',
        detail: 'Sealed cylinder refill delivered to your doorstep',
        qty: `${gasQty} kg`,
        rate: gasRate.toFixed(2),
        cost: gasCost
      })
    }
    if (orderWater) {
      invoiceItems.push({
        title: 'Water Tanker Supply',
        detail: 'Filtered water delivery in Lahore',
        qty: `${waterQty} gal`,
        rate: waterRate.toFixed(2),
        cost: waterCost
      })
    }

    const invoiceSnapshot = {
      orderId: id,
      date: fullOrderDateTime,
      customerName: orderName || name || 'Valued Customer',
      phone: phone || '',
      email: email || '',
      address: address || '',
      deliveryApplication: appConfig.label,
      assetIdentifier: assetIdentifier,
      paymentMethod: isCodEligible
        ? 'Cash on Delivery (COD) / Instant Wallet'
        : 'Advance Digital Payment (JazzCash, Easypaisa, NayaPay, Bank)',
      items: invoiceItems,
      subtotal: baseCost,
      deliveryFee: deliveryFee,
      total: total
    }

    // Persist new active order in state and localStorage
    const newActiveOrder = {
      orderId: id,
      placedAt: Date.now(),
      placedTime: orderTimeStr,
      placedDate: orderDateStr,
      placedDateTime: fullOrderDateTime,
      customerName: orderName || name || 'Valued Customer',
      phone: phone || '',
      email: email || '',
      address: address || '',
      itemsList,
      itemsSummary: itemsDesc,
      selectedFuelType,
      fuelQty,
      deliveryApplication,
      assetIdentifier,
      deliveryApplicationLabel: appConfig.label,
      orderFuel: true,
      total,
      status: 'confirmed',
      waUrl: waUrl,
      invoice: invoiceSnapshot
    }
    setActiveOrder(newActiveOrder)
    try {
      localStorage.setItem('zyphuel_active_order', JSON.stringify(newActiveOrder))
    } catch (e) { }

    // Funnel success step: the order request reached the dispatch hand-off
    captureOrderRequestSubmitted({
      fuel_grade: selectedFuelType,
      refuel_target: deliveryApplication,
      volume_litres: fuelQty,
      delivery_fee_pkr: deliveryFee,
      total_pkr: total,
      payment_option: isCodEligible ? 'cash_on_delivery' : 'advance_digital'
    })

    // Confirmed order (dispatch hand-off reached) — only fired when the order
    // actually completes, never on a failed/aborted submission.
    captureOrderSuccess({
      fuel_grade: selectedFuelType,
      refuel_target: deliveryApplication,
      volume_litres: fuelQty,
      delivery_fee_pkr: deliveryFee,
      total_pkr: total,
      payment_option: isCodEligible ? 'cash_on_delivery' : 'advance_digital'
    })

    setTrackerOpen(true)
  }

  // Invoice PDF download — jsPDF is dynamically imported so it stays out of the
  // initial bundle and only loads when the customer actually asks for the PDF.
  const handleInvoiceDownload = useCallback(async () => {
    const invoiceData = activeOrder?.invoice
    if (!invoiceData) {
      showToast('Invoice data is not available for this order.', 'error')
      return
    }
    try {
      const { generateInvoicePdf } = await import('../utils/generateInvoicePdf')
      await generateInvoicePdf(invoiceData)
    } catch (err) {
      showToast('Could not generate the invoice PDF. Please try again.', 'error')
    }
  }, [activeOrder, showToast])

  // Truck button submit
  const handleTruckClick = (isSandbox = false) => {
    if (officeStatus.isNightCutoffActive) {
      onOrderSubmitError(false)
      showToast('Online doorstep orders are closed between 10:00 PM and 8:00 AM PKT. Please contact our 24/7 WhatsApp emergency helpline.', 'error')
      return
    }
    if (isSubmittingRef.current) return
    if (!validateForm()) {
      onOrderSubmitError(true)
      showToast('Please check form inputs for errors.', 'error')
      return
    }

    onOrderReview()
    proceedOrderSubmission(false, isSandbox)
  }

  const proceedOrderSubmission = (isAdditional = false, isSandbox = false) => {
    if (officeStatus.isNightCutoffActive) {
      showToast('Online doorstep orders are closed between 10:00 PM and 8:00 AM PKT. Please contact our 24/7 WhatsApp emergency helpline.', 'error')
      return
    }
    isSubmittingRef.current = true

    const isSandboxOrder = isSandbox || isOrderGateBypassed()
    const orderPayload = {
      name,
      phone,
      email,
      address,
      orderFuel: true,
      selectedFuelType,
      fuelQty,
      deliveryApplication,
      assetIdentifier,
      isSandbox: isSandboxOrder,
      orderMode: isSandboxOrder ? 'QA_SANDBOX_VERIFICATION' : 'PRODUCTION_DISPATCH',
      submittedAt: new Date().toISOString()
    }
    localStorage.setItem('zyphuel_last_order', JSON.stringify(orderPayload))

    if (isSandboxOrder) {
      showToast('Order confirmed in QA Sandbox Mode! Doorstep dispatch simulated.', 'success')
    }

    const button = truckBtnRef.current
    if (!button) return

    const gsap = window.gsap
    if (!gsap) {
      button.classList.add('animation', 'done')
      startTracking(name, isAdditional)
      isSubmittingRef.current = false
      return
    }

    const box = button.querySelector('.box')
    const truck = button.querySelector('.truck')

    if (!button.classList.contains('done')) {
      if (!button.classList.contains('animation')) {
        button.classList.add('animation')
        gsap.to(button, { '--box-s': 1, '--box-o': 1, duration: 0.3, delay: 0.5 })
        gsap.to(box, { x: 0, duration: 0.4, delay: 0.7 })
        gsap.to(button, { '--hx': -5, '--bx': 50, duration: 0.18, delay: 0.92 })
        gsap.to(box, { y: 0, duration: 0.1, delay: 1.15 })
        gsap.set(button, { '--truck-y': 0, '--truck-y-n': -26 })
        gsap.to(button, {
          '--truck-y': 1, '--truck-y-n': -25, duration: 0.2, delay: 1.25,
          onComplete: () => {
            gsap.timeline({
              onComplete: () => {
                button.classList.add('done')
                startTracking(name, isAdditional)
                isSubmittingRef.current = false
              }
            })
              .to(truck, { x: 0, duration: 0.4 })
              .to(truck, { x: 40, duration: 1 })
              .to(truck, { x: 20, duration: 0.6 })
              .to(truck, { x: 96, duration: 0.4 })
            gsap.to(button, { '--progress': 1, duration: 2.4, ease: 'power2.in' })
          }
        })
      }
    } else {
      button.classList.remove('animation', 'done')
      if (gsap) {
        gsap.set(truck, { x: 4 })
        gsap.set(button, { '--progress': 0, '--hx': 0, '--bx': 0, '--box-s': 0.5, '--box-o': 0, '--truck-y': 0, '--truck-y-n': -26 })
        gsap.set(box, { x: -24, y: -6 })
      }
      isSubmittingRef.current = false
      startTracking(name, isAdditional)
    }
  }

  const closeTracker = () => {
    setTrackerOpen(false)
  }

  const resetOrder = () => {
    closeTracker()
    const button = truckBtnRef.current
    if (button) {
      button.classList.remove('animation', 'done')
      const gsap = window.gsap
      if (gsap) {
        const truck = button.querySelector('.truck')
        const box = button.querySelector('.box')
        gsap.set(truck, { x: 4 })
        gsap.set(button, { '--progress': 0, '--hx': 0, '--bx': 0, '--box-s': 0.5, '--box-o': 0, '--truck-y': 0, '--truck-y-n': -26 })
        gsap.set(box, { x: -24, y: -6 })
      }
    }
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }



  return (
    <div ref={pageRef}>
      <main style={{ paddingTop: 'var(--nav-height)' }}>

        {/* Live Fuel Price Ticker */}
        <div className="price-ticker-wrap">
          <style>{`
            #fuel-price-ticker {
              display: flex !important;
              align-items: center !important;
              white-space: nowrap !important;
              width: max-content !important;
              will-change: transform !important;
              animation: tickerSlideLTR 32s linear infinite !important;
            }
            #fuel-price-ticker:hover {
              animation-play-state: paused !important;
            }
          `}</style>
          <div className="price-ticker" id="fuel-price-ticker">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="price-ticker-track">
                <div className="ticker-item">
                  <span className="ticker-bullet"></span>
                  <span>Petrol (Premier Euro 5): </span>
                  <strong>{`Rs. ${prices.petrol.toFixed(2)}`}</strong>
                  <span>/L</span>
                  <span className="price-up">Live <i className="fa-solid fa-caret-up"></i></span>
                </div>
                <div className="ticker-item">
                  <span className="ticker-bullet"></span>
                  <span>Diesel (Hi-Cetane Euro 5): </span>
                  <strong>{`Rs. ${prices.diesel.toFixed(2)}`}</strong>
                  <span>/L</span>
                  <span className="price-up">Live <i className="fa-solid fa-caret-up"></i></span>
                </div>
                <div className="ticker-item">
                  <span className="ticker-bullet"></span>
                  <span>High-Octane (Euro 5): </span>
                  <strong>{`Rs. ${prices.highOctane.toFixed(2)}`}</strong>
                  <span>/L</span>
                  <span className="price-up">Live <i className="fa-solid fa-caret-up"></i></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Form Section */}
        <section id="order" className="order-section section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <h1 className="section-title">Book Doorstep Fuel Refueling Online in Lahore</h1>
              <p className="section-subtitle">Select fuel grade, choose delivery volume (5L–15L Max), and get calibrated fuel dispatched directly to your location within 45 minutes.</p>
            </div>

            {/* Official Scanned Order Authenticity Verification Banner */}
            {verifiedOrderParam && (
              <div className="order-verified-banner fade-in-up" role="alert">
                <div className="verified-banner-inner">
                  <div className="verified-banner-icon">
                    <i className="fa-solid fa-circle-check"></i>
                  </div>
                  <div className="verified-banner-text">
                    <div className="verified-banner-title">
                      OFFICIAL DISPATCH ORDER VERIFIED &bull; #{verifiedOrderParam}
                    </div>
                    <div className="verified-banner-desc">
                      Certified Authentic Zyphuel Delivery Order &bull; Calibrated 0.01L Digital Flow Meter &bull; OGRA Euro-V Compliant Supply &bull; Lahore Hub #01
                    </div>
                  </div>
                  <button
                    type="button"
                    className="verified-banner-close"
                    onClick={() => setVerifiedOrderParam(null)}
                    aria-label="Dismiss verification banner"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>
            )}



            <div className="order-container-grid">

              {/* Left: Order Form */}
              <div className="order-form-panel fade-in-up" id="main-order-panel">
                <form id="fuel-order-form" noValidate onSubmit={e => e.preventDefault()}>

                  {/* Order Progress Stepper */}
                  <div className="order-progress-stepper" style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'rgba(2, 132, 199, 0.05)',
                    border: '1px solid rgba(2, 132, 199, 0.15)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    marginBottom: '26px',
                    gap: '8px',
                    overflowX: 'auto'
                  }}>
                    {[
                      { num: '01', label: 'Fuel', active: Boolean(selectedFuelType), icon: 'fa-gas-pump', img: '/images/fuel.webp' },
                      { num: '02', label: 'Target Asset', active: Boolean(deliveryApplication), icon: 'fa-bullseye', img: '/images/Target Asset.webp' },
                      { num: '03', label: 'Volume (L)', active: Boolean(fuelQty >= 5), icon: 'fa-sliders', img: '/images/Volume L.webp' },
                      { num: '04', label: 'Delivery', active: Boolean(address.trim().length > 3), icon: 'fa-location-dot', img: '/images/Delivery.webp' },
                      { num: '05', label: 'Contact', active: Boolean(name && phone), icon: 'fa-truck-fast', img: '/images/Contact.webp' }
                    ].map((st, i) => (
                      <div key={st.num} className="stepper-step" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                        <div
                          onMouseEnter={(e) => handleImageMouseEnter(st.img, st.label, `Step ${st.num} Overview`, e)}
                          onMouseMove={handleImageMouseMove}
                          onMouseLeave={handleImageMouseLeave}
                          onClick={(e) => triggerFullMagnify(st.img, st.label, `Step ${st.num} Overview`, e)}
                          title={`Click or hover to zoom ${st.label} image`}
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            border: st.active ? '2px solid var(--accent-color, #0369a1)' : '1px solid rgba(15, 23, 42, 0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: st.active ? 'var(--accent-color, #0369a1)' : 'rgba(15, 23, 42, 0.06)',
                            color: st.active ? '#ffffff' : 'var(--text-secondary, #64748b)',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            transition: 'all 0.3s ease',
                            flexShrink: 0,
                            cursor: 'zoom-in',
                            boxShadow: st.active ? '0 2px 8px rgba(2, 132, 199, 0.25)' : 'none'
                          }}
                        >
                          {st.img ? (
                            <img loading="lazy" decoding="async"
                              src={st.img}
                              alt=""
                              aria-hidden="true"
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                          ) : (
                            st.active ? <i className={`fa-solid ${st.icon}`}></i> : st.num
                          )}
                        </div>
                        <span style={{
                          fontSize: '0.8rem',
                          fontWeight: st.active ? 600 : 500,
                          color: st.active ? 'var(--text-primary, #0f172a)' : 'var(--text-secondary, #64748b)'
                        }}>
                          {st.label}
                        </span>
                        {i < 4 && (
                          <div className="stepper-connector" style={{
                            width: '20px',
                            height: '2px',
                            background: st.active ? 'var(--accent-color, #0369a1)' : 'rgba(15, 23, 42, 0.1)',
                            marginLeft: '4px',
                            transition: 'background 0.3s ease'
                          }} />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* 1. Select Fuel Type */}
                  <div className="form-block-title">
                    <i className="fa-solid fa-gas-pump"></i> 1. Select Fuel Type
                  </div>
                  {errors.items && <div className="validation-error-label" style={{ display: 'block', marginBottom: '15px' }}>{errors.items}</div>}

                  <div className="category-selector-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '14px', marginBottom: '22px' }}>
                    {['petrol', 'diesel', 'highOctane'].map((type) => {
                      const isSelected = selectedFuelType === type
                      return (
                        <div
                          key={type}
                          className={`category-card${isSelected ? ' active' : ''}`}
                          onClick={() => {
                            setSelectedFuelType(type)
                            captureSelectFuelType({ fuel_grade: type, selection_source: 'card' })
                          }}
                          style={{
                            cursor: 'pointer',
                            userSelect: 'none',
                            padding: '12px',
                            borderRadius: '14px',
                            border: isSelected ? '2px solid var(--brand-primary, #0369a1)' : '1px solid var(--border-color, #e2e8f0)',
                            background: isSelected ? 'rgba(2, 132, 199, 0.05)' : '#ffffff',
                            boxShadow: isSelected ? '0 6px 16px rgba(2, 132, 199, 0.12)' : '0 1px 3px rgba(0,0,0,0.03)',
                            transition: 'all 0.25s ease',
                            display: 'flex',
                            flexDirection: 'column'
                          }}
                        >
                          <div
                            className="fuel-img-frame"
                            onMouseEnter={(e) => handleImageMouseEnter(
                              FUEL_IMAGES[type],
                              `${FUEL_DISPLAY[type]} (Euro-V)`,
                              `Live Rate: Rs. ${prices[type].toFixed(2)}/L`,
                              e
                            )}
                            onMouseMove={handleImageMouseMove}
                            onMouseLeave={handleImageMouseLeave}
                            onClick={(e) => triggerFullMagnify(
                              FUEL_IMAGES[type],
                              `${FUEL_DISPLAY[type]} (Euro-V)`,
                              `Live Rate: Rs. ${prices[type].toFixed(2)}/L`,
                              e
                            )}
                            title={`Click or hover to zoom ${FUEL_DISPLAY[type]}`}
                            style={{
                              position: 'relative',
                              width: '100%',
                              height: '110px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              marginBottom: '10px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid rgba(226, 232, 240, 0.9)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '6px',
                              cursor: 'zoom-in'
                            }}
                          >
                            <img loading="eager" fetchpriority="high" decoding="async"
                              src={FUEL_IMAGES[type]}
                              alt=""
                              aria-hidden="true"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              style={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                width: 'auto',
                                height: 'auto',
                                objectFit: 'contain',
                                transition: 'transform 0.3s ease'
                              }}
                            />
                            {/* Magnify badge */}
                            <div
                              style={{
                                position: 'absolute',
                                top: '6px',
                                left: '6px',
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: 'rgba(15, 23, 42, 0.65)',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.65rem',
                                backdropFilter: 'blur(4px)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
                                transition: 'all 0.2s ease'
                              }}
                              title="Magnify image"
                            >
                              <i className="fa-solid fa-magnifying-glass-plus"></i>
                            </div>

                            {/* Checkmark indicator */}
                            <div style={{
                              position: 'absolute',
                              top: '6px',
                              right: '6px',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              background: isSelected ? 'var(--brand-primary, #0369a1)' : 'rgba(255, 255, 255, 0.92)',
                              color: isSelected ? '#ffffff' : '#94a3b8',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.75rem',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.15)'
                            }}>
                              <i className={`fa-solid ${isSelected ? 'fa-check' : 'fa-circle'}`}></i>
                            </div>
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--text-primary)', marginBottom: '1px' }}>
                              {FUEL_DISPLAY[type]}
                            </div>
                            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--brand-primary, #0369a1)' }}>
                              {`Rs. ${prices[type].toFixed(2)}/L`}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* 2. Fuel Delivery Application / Refueling Target */}
                  <div className="form-block-title" style={{ marginTop: '10px' }}>
                    <i className="fa-solid fa-bullseye"></i> 2. Fuel Delivery Application (Refueling Target)
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '-6px', marginBottom: '14px' }}>
                    Where should our mobile bowser pump the fuel? Select your preferred target:
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 130px), 1fr))', gap: '12px', marginBottom: '16px' }}>
                    {Object.values(DELIVERY_APPLICATION_CONFIG).map((app) => {
                      const isSelected = deliveryApplication === app.id
                      return (
                        <div
                          key={app.id}
                          onClick={() => {
                            setDeliveryApplication(app.id)
                            captureRefuelTargetSelected({
                              refuel_target: app.id,
                              fuel_grade: selectedFuelType
                            })
                          }}
                          style={{
                            cursor: 'pointer',
                            userSelect: 'none',
                            padding: '12px',
                            borderRadius: '14px',
                            border: isSelected ? '2px solid var(--brand-primary, #0369a1)' : '1px solid var(--border-color, #e2e8f0)',
                            background: isSelected ? 'rgba(2, 132, 199, 0.05)' : '#ffffff',
                            boxShadow: isSelected ? '0 6px 16px rgba(2, 132, 199, 0.12)' : '0 1px 3px rgba(0,0,0,0.03)',
                            transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                            display: 'flex',
                            flexDirection: 'column',
                            position: 'relative'
                          }}
                        >
                          <div
                            className="target-img-frame"
                            onMouseEnter={(e) => handleImageMouseEnter(
                              app.image,
                              app.label,
                              'Refueling Application Target',
                              e
                            )}
                            onMouseMove={handleImageMouseMove}
                            onMouseLeave={handleImageMouseLeave}
                            onClick={(e) => triggerFullMagnify(
                              app.image,
                              app.label,
                              'Refueling Application Target',
                              e
                            )}
                            title={`Click or hover to zoom ${app.label}`}
                            style={{
                              position: 'relative',
                              width: '100%',
                              height: '96px',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              marginBottom: '8px',
                              backgroundColor: '#f8fafc',
                              border: '1px solid rgba(226, 232, 240, 0.9)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '6px',
                              cursor: 'zoom-in'
                            }}
                          >
                            <img loading="eager" decoding="async"
                              src={app.image}
                              alt=""
                              aria-hidden="true"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              style={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                width: 'auto',
                                height: 'auto',
                                objectFit: 'contain',
                                transition: 'transform 0.3s ease'
                              }}
                            />
                            {/* Magnify badge */}
                            <div
                              style={{
                                position: 'absolute',
                                top: '5px',
                                left: '5px',
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                background: 'rgba(15, 23, 42, 0.65)',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.62rem',
                                backdropFilter: 'blur(4px)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                              }}
                              title="Magnify image"
                            >
                              <i className="fa-solid fa-magnifying-glass-plus"></i>
                            </div>

                            {/* Checkmark indicator */}
                            <div style={{
                              position: 'absolute',
                              top: '5px',
                              right: '5px',
                              width: '22px',
                              height: '22px',
                              borderRadius: '50%',
                              background: isSelected ? 'var(--brand-primary, #0369a1)' : 'rgba(255, 255, 255, 0.92)',
                              color: isSelected ? '#ffffff' : '#94a3b8',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.7rem',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.15)'
                            }}>
                              <i className={`fa-solid ${isSelected ? 'fa-check' : 'fa-circle'}`}></i>
                            </div>
                          </div>

                          <div style={{ textAlign: 'center', marginTop: '2px' }}>
                            <span style={{ fontSize: '0.86rem', fontWeight: isSelected ? 800 : 600, color: isSelected ? 'var(--brand-primary, #0369a1)' : 'var(--text-primary)', lineHeight: 1.25 }}>
                              {app.shortLabel}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* 3. Configure Fuel Quantity */}
                  <div className="form-block-title" style={{ marginTop: '10px' }}>
                    <i className="fa-solid fa-scale-balanced"></i> 3. Configure Fuel Quantity
                  </div>

                  <div className="quantity-config-card animated fadeIn" style={{ marginBottom: '20px' }}>
                    <div className="quantity-config-header">
                      <span className="config-title"><i className="fa-solid fa-gas-pump"></i>{` Fuel Volume (${FUEL_DISPLAY[selectedFuelType]})`}</span>
                      <span className="config-unit">5L – 15L Max per Order</span>
                    </div>

                    <div className="form-group">
                      <div className="stepper-wrap" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div className="quantity-stepper">
                            <button type="button" className="stepper-btn" aria-label="Decrease fuel quantity"
                              onClick={() => syncFuelQty(fuelQty - 1, 'stepper')}
                              disabled={fuelQty <= 5}>-</button>
                            <input type="number" className="stepper-input"
                              value={fuelQty} min="5" max="15" step="1"
                              onChange={e => syncFuelQty(e.target.value, 'input')}
                              aria-label="Fuel quantity in Litres" />
                            <button type="button" className="stepper-btn" aria-label="Increase fuel quantity"
                              onClick={() => syncFuelQty(fuelQty + 1, 'stepper')}
                              disabled={fuelQty >= 15}>+</button>
                          </div>
                          <span style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '1.05rem' }}>Litres</span>
                        </div>
                        <div className="stepper-delivery-badge" style={{ marginLeft: 'auto' }}>
                          <span style={{ fontSize: '0.82rem', color: '#c2410c', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            <i className="fa-solid fa-truck"></i><span>Delivery Charges: </span><strong>{`Rs. ${standardFee}`}</strong>
                          </span>
                        </div>
                      </div>

                      <input type="range" className="slider-control"
                        min="5" max="15" step="1" value={fuelQty}
                        onChange={e => syncFuelQty(e.target.value, 'slider')}
                        aria-label="Fuel quantity slider" />
                      <div className="limits-row">
                        <span>Min: 5 L</span>
                        <span>Max: 15 L (Doorstep Limit)</span>
                      </div>

                      {/* Quick Select Volume Buttons */}
                      <div style={{ marginTop: '12px' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                          Quick Select Volume:
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {[5, 7, 10, 12, 15].map(qty => (
                            <button
                              key={qty}
                              type="button"
                              onClick={() => syncFuelQty(qty, 'preset')}
                              style={{
                                padding: '5px 11px',
                                fontSize: '0.82rem',
                                borderRadius: '6px',
                                fontWeight: fuelQty === qty ? 700 : 500,
                                background: fuelQty === qty ? 'var(--brand-primary, #0369a1)' : 'rgba(0, 0, 0, 0.04)',
                                color: fuelQty === qty ? '#ffffff' : 'var(--text-primary)',
                                border: fuelQty === qty ? '1px solid var(--brand-primary, #0369a1)' : '1px solid rgba(0, 0, 0, 0.1)',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                              }}
                            >
                              {`${qty} L${qty === 15 ? ' Max' : ''}`}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4. Delivery Details */}
                  <div className="form-block-title" style={{ marginTop: '30px' }}>
                    <i className="fa-solid fa-location-dot"></i> 4. Delivery Details
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="address-input">Delivery Address in Lahore</label>
                    <input type="text" className="form-control" id="address-input"
                      placeholder="e.g. House 45, Block Y, Phase 3, DHA, Lahore"
                      value={address} onChange={e => setAddress(e.target.value)} onBlur={() => { if (address.trim().length >= 15) onAddressSubmit() }} required />
                    {errors.address && <div className="validation-error-label" style={{ display: 'block' }}>{errors.address}</div>}
                  </div>

                  {/* Delivery Speed Option */}
                  <div className="form-group" style={{ marginBottom: '25px' }}>
                    <label className="form-label" style={{ marginBottom: '8px' }}>
                      <i className="fa-solid fa-truck-fast"></i> Delivery Speed Option
                    </label>

                    <div className="schedule-options">
                      <div
                        id="option-speed-simple"
                        className="schedule-card active"
                        style={{
                          cursor: 'pointer',
                          userSelect: 'none',
                          borderRadius: '12px',
                          border: '2px solid var(--brand-primary, #0369a1)',
                          background: 'rgba(2, 132, 199, 0.08)',
                          padding: '16px 18px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '14px',
                          boxShadow: '0 4px 14px rgba(2, 132, 199, 0.15)',
                          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                      >
                        <div style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          border: '6px solid var(--brand-primary, #0369a1)',
                          backgroundColor: '#ffffff',
                          flexShrink: 0,
                          transition: 'all 0.2s ease'
                        }}></div>
                        <div className="schedule-info" style={{ display: 'flex', flexDirection: 'column' }}>
                          <span className="schedule-title" style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <i className="fa-solid fa-clock" style={{ color: 'var(--brand-primary, #0369a1)' }}></i> Standard Doorstep Dispatch
                          </span>
                          <span className="schedule-desc" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                            Guaranteed delivery within 45 mins on doorstep across Lahore
                          </span>

                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 5. Contact Details */}
                  <div className="form-block-title">
                    <i className="fa-solid fa-user-shield"></i> 5. Contact Details
                  </div>
                  <div className="form-group-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name-input">Full Name</label>
                      <input type="text" className="form-control" id="name-input"
                        placeholder="Enter your full name"
                        value={name} onChange={e => setName(e.target.value)} onBlur={() => { if (name.trim().length >= 3 && phone && phone.trim().length >= 10) onContactSubmit() }} required />
                      {errors.name && <div className="validation-error-label" style={{ display: 'block' }}>{errors.name}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone-input">Phone Number </label>
                      <input type="tel" className="form-control" id="phone-input"
                        placeholder="+92-300-1234567"
                        value={phone} onChange={e => setPhone(e.target.value)} required />
                      {errors.phone && <div className="validation-error-label" style={{ display: 'block' }}>{errors.phone}</div>}
                    </div>
                    <div className="form-group full-width" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="email-input">Email Address</label>
                      <input type="email" className="form-control" id="email-input"
                        placeholder="email@address.com"
                        value={email} onChange={e => setEmail(e.target.value)} required />
                      {errors.email && <div className="validation-error-label" style={{ display: 'block' }}>{errors.email}</div>}
                    </div>
                  </div>

                  {/* 6. Payment Mode: Cash on Delivery & Instant Online Wallets */}
                  <div className="form-block-title" style={{ marginTop: '25px' }}>
                    <i className="fa-solid fa-wallet"></i> 6. Payment Options
                  </div>
                  <div className="form-group" style={{ marginBottom: '28px' }}>
                    {isCodEligible ? (
                      <div className="payment-summary-card cod" style={{
                        padding: '16px 18px',
                        borderRadius: '12px',
                        border: '1px solid #10b981',
                        backgroundColor: '#f0fdf4',
                        boxShadow: '0 2px 8px rgba(16, 185, 129, 0.07)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '11px'
                      }}>
                        {/* Header Row */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                            <div style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              backgroundColor: '#10b981',
                              color: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.95rem',
                              flexShrink: 0
                            }}>
                              <i className="fa-solid fa-money-bill-wave"></i>
                            </div>
                            <div style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#064e3b' }}>
                              Payment Mode: Cash on Delivery (COD) Enabled
                            </div>
                          </div>
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: '999px',
                            backgroundColor: '#dcfce7',
                            color: '#15803d',
                            border: '1px solid #86efac'
                          }}>
                            ✓ 5L – 10L Orders
                          </span>
                        </div>

                        {/* Summarized Key Info Points */}
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                          gap: '10px',
                          background: '#ffffff',
                          borderRadius: '10px',
                          padding: '11px 14px',
                          border: '1px solid #e2e8f0'
                        }}>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                            <i className="fa-solid fa-hand-holding-dollar" style={{ color: '#10b981', marginTop: '3px', fontSize: '0.9rem' }}></i>
                            <div>
                              <strong style={{ fontSize: '0.82rem', color: '#0f172a', display: 'block' }}>Cash on Delivery</strong>
                              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Please keep exact change ready upon bowser arrival.</span>
                            </div>
                          </div>


                        </div>

                        {/* Branded Instant Payment Chips */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '2px' }}>
                          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Accepted:
                          </span>
                          {INSTANT_PAYMENT_METHODS.map((method) => (
                            <span
                              key={method.name}
                              onMouseEnter={(e) => handleImageMouseEnter(method.img, method.name, 'Digital Payment Channel', e)}
                              onMouseMove={handleImageMouseMove}
                              onMouseLeave={handleImageMouseLeave}
                              onClick={(e) => triggerFullMagnify(method.img, method.name, 'Digital Payment Channel', e)}
                              title={`Click or hover to zoom ${method.name} logo`}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '3px 9px',
                                borderRadius: '6px',
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                background: method.bg,
                                color: method.color,
                                border: `1px solid ${method.border}`,
                                cursor: 'zoom-in',
                                transition: 'transform 0.15s ease'
                              }}
                            >
                              <img loading="lazy" decoding="async"
                                src={method.img}
                                alt={method.name}
                                width={16}
                                height={16}
                                style={{
                                  width: '16px',
                                  height: '16px',
                                  objectFit: 'contain',
                                  borderRadius: '3px',
                                  display: 'inline-block',
                                  verticalAlign: 'middle'
                                }}
                                onError={(e) => { e.currentTarget.style.display = 'none' }}
                              />
                              {method.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="payment-summary-card advance" style={{
                        padding: '16px 18px',
                        borderRadius: '12px',
                        border: '1px solid rgba(14, 165, 233, 0.4)',
                        backgroundColor: '#f0f9ff',
                        boxShadow: '0 2px 8px rgba(14, 165, 233, 0.08)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '11px'
                      }}>
                        {/* Header Row */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                            <div style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              backgroundColor: '#0369a1',
                              color: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.95rem',
                              flexShrink: 0
                            }}>
                              <i className="fa-solid fa-building-columns"></i>
                            </div>
                            <div style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0369a1' }}>
                              Advance Digital Payment Required
                            </div>
                          </div>
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: '999px',
                            backgroundColor: '#e0f2fe',
                            color: '#0369a1',
                            border: '1px solid #7dd3fc'
                          }}>
                            11L – 15L Max Orders
                          </span>
                        </div>

                        {/* Summarized Key Info Points */}
                        <div style={{
                          background: '#ffffff',
                          borderRadius: '10px',
                          padding: '11px 14px',
                          border: '1px solid #e2e8f0'
                        }}>
                          <p style={{ margin: 0, fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                            Safety compliance mandates advance confirmation for dispatches exceeding 10L. Transfer instantly via your preferred channel prior to bowser departure:
                          </p>
                        </div>

                        {/* Branded Instant Payment Chips */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '2px' }}>
                          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Supported Channels:
                          </span>
                          {INSTANT_PAYMENT_METHODS.map((method) => (
                            <span
                              key={method.name}
                              onMouseEnter={(e) => handleImageMouseEnter(method.img, method.name, 'Digital Payment Channel', e)}
                              onMouseMove={handleImageMouseMove}
                              onMouseLeave={handleImageMouseLeave}
                              onClick={(e) => triggerFullMagnify(method.img, method.name, 'Digital Payment Channel', e)}
                              title={`Click or hover to zoom ${method.name} logo`}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '3px 9px',
                                borderRadius: '6px',
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                background: method.bg,
                                color: method.color,
                                border: `1px solid ${method.border}`,
                                cursor: 'zoom-in',
                                transition: 'transform 0.15s ease'
                              }}
                            >
                              <img loading="lazy" decoding="async"
                                src={method.img}
                                alt={method.name}
                                width={16}
                                height={16}
                                style={{
                                  width: '16px',
                                  height: '16px',
                                  objectFit: 'contain',
                                  borderRadius: '3px',
                                  display: 'inline-block',
                                  verticalAlign: 'middle'
                                }}
                                onError={(e) => { e.currentTarget.style.display = 'none' }}
                              />
                              {method.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile Live Order Summary Preview (Visible right above submit button on mobile/tablets <992px) */}
                  <div className="mobile-order-summary-preview" style={{
                    display: 'none',
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                    border: '1.5px solid #e2e8f0',
                    marginBottom: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {`${fuelQty}L ${FUEL_DISPLAY[selectedFuelType]} • ${DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.shortLabel || 'Standard Delivery'}`}
                      </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0369a1' }}>
                        🚚 Doorstep Dispatch (Within 45 Mins)
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '8px', borderTop: '1px dashed #cbd5e1' }}>
                      <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>Estimated Total:</span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--brand-primary, #0369a1)' }}>
                        {fmt(total)}
                      </span>
                    </div>
                  </div>



                  {/* Complete Order Button Guard with QA Sandbox Fallback */}
                  {officeStatus.isNightCutoffActive ? (
                    <div className="night-cutoff-card" id="night-order-cutoff-guard" style={{
                      background: 'linear-gradient(135deg, #0b1329 0%, #1e293b 100%)',
                      border: '1.5px solid rgba(245, 158, 11, 0.5)',
                      borderRadius: '16px',
                      padding: '24px 20px',
                      marginTop: '16px',
                      textAlign: 'center',
                      boxShadow: '0 12px 30px -6px rgba(0, 0, 0, 0.45)',
                      color: '#ffffff',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', padding: '6px 14px', borderRadius: '30px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '14px', border: '1px solid rgba(245, 158, 11, 0.35)' }}>
                        <i className="fa-solid fa-moon"></i>
                        <span>Order Intake Cutoff Active (10:00 PM – 8:00 AM PKT)</span>
                      </div>

                      <div style={{ margin: '0 0 10px', fontSize: '1.25rem', color: '#f8fafc', fontWeight: 800 }}>
                        رات 10 بجے کے بعد آن لائن آرڈرز بند ہیں
                      </div>
                      <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.6, maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
                        Doorstep fuel delivery order intake closes strictly at <strong>10:00 PM</strong> every night and resumes tomorrow morning at <strong>8:00 AM PKT</strong>. Under operational safety protocols, standard retail dispatch is paused until the morning window opens.
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: 0, fontSize: '0.84rem' }}>
                        <div style={{ background: 'rgba(255, 255, 255, 0.06)', padding: '8px 14px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                          <span style={{ color: '#94a3b8' }}>Current Lahore Time: </span>
                          <strong style={{ color: '#38bdf8' }}>{`${officeStatus.currentTime || '10:00+ PM'} (PKT)`}</strong>
                        </div>
                        <div style={{ background: 'rgba(255, 255, 255, 0.06)', padding: '8px 14px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                          <span style={{ color: '#94a3b8' }}>Orders Reopen: </span>
                          <strong style={{ color: '#34d399' }}>{`${officeStatus.nextOrderReopen || 'Tomorrow at 8:00 AM PKT'}`}</strong>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="button-wrapper">
                      <button
                        type="button"
                        className="truck-button"
                        id="truck-submit-btn"
                        data-testid="truck-submit-btn"
                        ref={truckBtnRef}
                        onClick={() => handleTruckClick(false)}
                      >
                        <span className="default">Complete Order</span>
                        <span className="success">
                          Order Placed
                          <svg viewBox="0 0 12 10">
                            <polyline points="1.5 6 4.5 9 10.5 1"></polyline>
                          </svg>
                        </span>
                        <div className="truck">
                          <div className="wheel"></div>
                          <div className="back"></div>
                          <div className="front"></div>
                          <div className="box"></div>
                        </div>
                      </button>
                    </div>
                  )}
                </form>
              </div>

              {/* Right: Order Summary */}
              <div className="order-summary-sidebar">
                <div className="summary-card">
                  <div className="summary-title">
                    Order Summary
                    <span className="badge" id="summary-badge-city">Lahore</span>
                  </div>

                  {/* Fuel Breakdown */}
                  {orderFuel && (
                    <div className="summary-section" style={{ borderBottom: '1px solid rgba(226, 232, 240, 0.4)', paddingBottom: '10px', marginBottom: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px', fontSize: '0.9rem' }}>
                        <i className="fa-solid fa-gas-pump" style={{ color: 'var(--accent-color)' }}></i> Fuel Delivery
                      </div>
                      <div className="summary-row" style={{ marginTop: '2px', marginBottom: '2px' }}>
                        <span>Fuel Type</span>
                        <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <img loading="lazy" decoding="async"
                            src={FUEL_IMAGES[selectedFuelType]}
                            alt=""
                            aria-hidden="true"
                            title={`Click or hover to zoom ${FUEL_DISPLAY[selectedFuelType]}`}
                            onMouseEnter={(e) => handleImageMouseEnter(
                              FUEL_IMAGES[selectedFuelType],
                              `${FUEL_DISPLAY[selectedFuelType]} (Euro-V)`,
                              `Unit Rate: Rs. ${fuelRate.toFixed(2)}/L`,
                              e
                            )}
                            onMouseMove={handleImageMouseMove}
                            onMouseLeave={handleImageMouseLeave}
                            onClick={(e) => triggerFullMagnify(
                              FUEL_IMAGES[selectedFuelType],
                              `${FUEL_DISPLAY[selectedFuelType]} (Euro-V)`,
                              `Unit Rate: Rs. ${fuelRate.toFixed(2)}/L`,
                              e
                            )}
                            style={{ width: '22px', height: '22px', borderRadius: '4px', objectFit: 'contain', background: '#f8fafc', border: '1px solid #e2e8f0', cursor: 'zoom-in', padding: '1px' }}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                          {FUEL_DISPLAY[selectedFuelType]}
                        </strong>
                      </div>
                      <div className="summary-row" style={{ marginTop: '2px', marginBottom: '2px' }}>
                        <span>Refueling Target</span>
                        <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <img loading="lazy" decoding="async"
                            src={DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.image}
                            alt=""
                            aria-hidden="true"
                            title={`Click or hover to zoom ${DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.label}`}
                            onMouseEnter={(e) => handleImageMouseEnter(
                              DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.image,
                              DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.label,
                              'Refueling Application Target',
                              e
                            )}
                            onMouseMove={handleImageMouseMove}
                            onMouseLeave={handleImageMouseLeave}
                            onClick={(e) => triggerFullMagnify(
                              DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.image,
                              DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.label,
                              'Refueling Application Target',
                              e
                            )}
                            style={{ width: '22px', height: '22px', borderRadius: '4px', objectFit: 'contain', background: '#f8fafc', border: '1px solid #e2e8f0', cursor: 'zoom-in', padding: '1px' }}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                          {DELIVERY_APPLICATION_CONFIG[deliveryApplication]?.shortLabel || 'Direct Fill'}
                          {assetIdentifier ? ` (${assetIdentifier})` : ''}
                        </strong>
                      </div>
                      <div className="summary-row" style={{ marginTop: '2px', marginBottom: '2px' }}>
                        <span>Quantity</span>
                        <strong>{`${fuelQty} Litres`}</strong>
                      </div>
                      <div className="summary-row" style={{ marginTop: '2px', marginBottom: '2px' }}>
                        <span>Unit Rate</span>
                        <strong>{`Rs. ${fuelRate.toFixed(2)}/L`}</strong>
                      </div>
                      <div className="summary-row" style={{ marginTop: '2px', marginBottom: '2px' }}>
                        <span>Fuel Cost</span>
                        <strong>{fmt(fuelCost)}</strong>
                      </div>
                    </div>
                  )}

                  <div className="summary-row">
                    <span>Base Subtotal</span>
                    <strong id="summary-base-cost">{fmt(baseCost)}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Dispatch Window</span>
                    <strong>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <i className="fa-solid fa-clock" style={{ color: '#0369a1' }}></i> Within 45 Mins
                      </span>
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Delivery Charges</span>
                    <strong>
                      {deliveryFee === 0 ? (
                        <span style={{ color: 'var(--success-mint)' }}>Free (Included)</span>
                      ) : (
                        <span>
                          {fmt(deliveryFee)}

                        </span>
                      )}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Payment Mode</span>
                    <strong>
                      <span style={{ color: isCodEligible ? '#047857' : '#0369a1', fontWeight: 700, fontSize: '0.82rem' }}>
                        {isCodEligible ? 'COD / Online Payments' : 'Advance Digital Transfer'}
                      </span>
                    </strong>
                  </div>

                  <div className="summary-row total-row">
                    <span>Total Estimated</span>
                    <span className="total-amount" id="summary-total-cost">{fmt(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO On-Page Guide & FAQ Section: Doorstep Diesel & Petrol Delivery in Lahore */}
        {/* Page-specific depth: six-step flow, fee table, payment and cut-off rules.
            Rendered into the prerendered HTML so a crawler gets it without JS. */}
        <PageDeepDive {...ORDER_DEEP_DIVE} />

        <section className="order-seo-info section-padding" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid var(--border-color)', marginTop: '40px' }}>
          <div className="container" style={{ maxWidth: '1000px' }}>
            <div>
              <div className="hero-subtitle-badge" data-reveal="up" style={{ backgroundColor: 'var(--brand-petrol)', borderColor: 'rgba(58,134,200,0.15)', color: '#1a4f7c' }}>
                <i className="fa-solid fa-truck-fast"></i>
                <span>Verified Fuel Logistics Lahore</span>
              </div>
              <h2 className="section-title" data-reveal="up" data-reveal-delay="0.06" style={{ fontSize: '1.8rem', marginTop: '10px', marginBottom: '16px' }}>
                Doorstep Diesel &amp; Petrol Delivery in Lahore – On-Demand Fuel Service
              </h2>
              <p data-reveal="up" data-reveal-delay="0.1" style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
                Whether you need high-grade <strong>Euro-V Diesel</strong> for industrial standby generators, commercial fleet logistics, agricultural machinery, or <strong>Super Petrol</strong> and <strong>High-Octane 97</strong> delivered directly to your car doorstep in Lahore, Zyphuel provides certified, seamless, and timely fuel dispatch. Forget waiting in long petrol pump queues or transporting hazardous jerrycans—our specialized bowser fleet delivers calibrated fuel straight to your GPS location with zero short-fueling.
              </p>

              {/* 3 Pillars Grid */}
              <div data-reveal-stagger="0.1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px', margin: '30px 0' }}>
                <div data-reveal="up" style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ fontSize: '1.8rem', color: '#0ea5e9', marginBottom: '12px' }}><i className="fa-solid fa-truck-droplet"></i></div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>Diesel &amp; Generator Refueling</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Direct on-site diesel delivery for residential backup generators, corporate plazas, hospitals, construction equipment, and heavy commercial trucks across Lahore.
                  </p>
                </div>

                <div data-reveal="up" style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ fontSize: '1.8rem', color: '#10b981', marginBottom: '12px' }}><i className="fa-solid fa-gauge-high"></i></div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>Calibrated Volumetric Billing</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Every tanker nozzle is fitted with digital flow meters calibrated according to international accuracy standards, producing instant printed and digital receipts.
                  </p>
                </div>

                <div data-reveal="up" style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <div style={{ fontSize: '1.8rem', color: '#6366f1', marginBottom: '12px' }}><i className="fa-solid fa-clock-rotate-left"></i></div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>45-Min Doorstep Dispatch</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Strategic micro-hubs located across DHA Phase 1-9, Gulberg, Johar Town, Bahria Town, Model Town, and Cantonment ensure rapid delivery during operating hours.
                  </p>
                </div>
              </div>

              {/* Ordering FAQs Accordion */}
              <div data-reveal="up" style={{ marginTop: '40px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '20px', color: 'var(--text-primary)' }}>
                  Frequently Asked Questions (FAQ) – Ordering Fuel in Pakistan
                </h3>

                <div data-reveal-stagger="0.09" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div data-reveal="up" style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      1. How can I order diesel or petrol online in Lahore?
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      Simply choose your required fuel grade (Super Petrol, High-Octane 97, or Euro-V Diesel), select your refueling target asset (Car/SUV, Motorbike, Standby Generator, or Commercial Machinery), set your volume (5L to 15L Max) and enter your delivery address in Lahore. There is a single delivery window — within 45 minutes, with no express tier or priority surcharge. Our dispatcher immediately routes the nearest certified bowser to your location.
                    </p>
                  </div>

                  <div data-reveal="up" style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      2. What is the minimum and maximum quantity for doorstep delivery?
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      Doorstep consumer delivery is strictly <strong>5 Litres minimum</strong> up to <strong>15 Litres maximum</strong> per order. Standard delivery is fixed at <strong>Rs. 300.00</strong> for orders up to 10 Litres, while orders between 11L and 15L carry a structured dynamic dispatch fee between <strong>Rs. 320.00 and Rs. 400.00</strong> (scaled by volume) to cover specialized high-capacity load handling. Dispatched within 45 minutes across Lahore. For commercial bulk requirements exceeding 15 Litres (generators, plazas, commercial machinery), our B2B specialized bowsers provide scheduled bulk supply via corporate inquiry.
                    </p>
                  </div>

                  <div data-reveal="up" style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      3. Is Cash on Delivery (COD) supported?
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      Yes! Cash on Delivery (COD) is supported for orders between 5 and 10 Litres of fuel. If you don't have cash on hand upon delivery, our riders and bowser pilots also support instant on-spot digital transfers via <strong>JazzCash</strong>, <strong>Easypaisa</strong>, <strong>NayaPay</strong>, and <strong>Raast</strong> via QR code. For orders exceeding 10 Litres (11L to 15L Max), advance digital payment or online bank transfer is required for high-volume safety and dispatch verification. For commercial bulk refueling and corporate fleet accounts, we provide bank transfer, online payment, and corporate invoicing terms — <Link to="/contact/" style={{ color: '#0369a1', fontWeight: 600 }}>contact our corporate sales team</Link> or explore our <Link to="/services/#b2b" style={{ color: '#0369a1', fontWeight: 600 }}>commercial services</Link>.
                    </p>
                  </div>

                  <div data-reveal="up" style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      4. Are Zyphuel fuels tested and OGRA certified?
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      100% of Zyphuel fuel supplies are sourced directly from licensed primary oil marketing depots, compliant with official OGRA regulations and Euro-V environmental standards. Our team conducts regular density, flashpoint, and purity checks.
                    </p>
                  </div>

                  <div data-reveal="up" style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      5. How long does Zyphuel take to deliver fuel in Lahore?
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                             Every doorstep dispatch arrives <strong>within 45 minutes</strong> anywhere in covered Lahore areas. There is one delivery speed only — no priority tier and no express surcharge. A live countdown runs from the moment your order is confirmed. Desk support hours: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM.
                    </p>
                  </div>

                  <div data-reveal="up" style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      6. Can I order fuel for a standby generator or commercial machinery?
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      Yes. Choose one of four refueling targets — <strong>Car/Sedan/SUV, Motorbike/Scooter, Standby Generator, or Commercial Machinery</strong>. Doorstep orders cover 5–15 litres. Larger generator or commercial requirements beyond 15 litres are supplied through scheduled B2B bowsers via our corporate desk — <Link to="/contact/" style={{ color: '#0369a1', fontWeight: 600 }}>contact the corporate desk</Link> for bulk diesel scheduling.
                    </p>
                  </div>
                </div>
              </div>

              {/* Commercial Inquiries & Helpline Banner */}
              <div data-reveal="up" style={{
                marginTop: '32px',
                padding: '24px 28px',
                background: '#ffffff',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    Need Bulk Fuel Supply or Corporate Fleet Refueling?
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: '600px' }}>
                    Explore our dedicated commercial fueling packages with 50-meter long-reach hoses, consolidated monthly billing, and lab-tested Euro-V diesel.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Link to="/services/#b2b" className="btn btn-secondary" style={{ padding: '9px 18px', fontSize: '0.88rem' }}>
                    <i className="fa-solid fa-briefcase"></i> Commercial Services
                  </Link>
                  <Link to="/contact/" className="btn btn-ghost" style={{ padding: '9px 18px', fontSize: '0.88rem', color: '#0369a1', borderColor: 'rgba(2, 132, 199, 0.3)' }}>
                    <i className="fa-solid fa-headset"></i> Contact Support
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Pinned scrollytelling: what happens between the order and the doorstep */}
        <ScrollStory
          id="order-journey"
          eyebrow="From Order to Doorstep"
          title="How Your Fuel Reaches You"
          description="Four verified stages between placing the order and watching the meter at your doorstep."
          steps={[
            {
              short: 'Order placed',
              icon: 'fa-cart-shopping',
              title: 'Order placed online',
                             desc: 'Choose Petrol, Diesel or High-Octane, set the volume between 5 and 15 litres, and confirm your Lahore delivery address. Desk support hours: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM.',
              meta: '5 L minimum · 15 L maximum per doorstep order'
            },
            {
              short: 'Verification',
              icon: 'fa-clipboard-check',
              title: 'Requirement verification',
              desc: 'Our desk confirms the grade, volume and address, then schedules the slot for a within-45-minute doorstep dispatch.',
              meta: 'WhatsApp confirmation at +92 3230-112464'
            },
            {
              short: 'Dispatch',
              icon: 'fa-truck-droplet',
              title: 'Calibrated dispatch',
              desc: 'The nearest van is dispatched with a 0.01 L digital flow meter and an anti-tamper optical seal, so the delivered quantity matches the invoice line by line.',
              meta: 'Euro-V supply from OGRA-licensed terminals'
            },
            {
              short: 'Handover',
              icon: 'fa-receipt',
              title: 'Doorstep handover',
              desc: 'Fuel is dispensed into your car, motorbike, standby generator or commercial machinery while you watch the meter. You receive a QR-verified invoice with a Code 128 barcode.',
              meta: 'Delivery fee: Rs. 300 up to 10 L · Rs. 320–400 for 11–15 L'
            }
          ]}
        />
      </main>

      {/* Interactive Floating On-Cursor Image Magnifier Preview */}
      {hoverPreview && (
        <div
          className="cursor-magnifier-float-preview"
          id="cursor-magnifier-float-card"
          style={{
            position: 'fixed',
            left: `${getFloatingPreviewCoords(hoverPreview.x, hoverPreview.y).left}px`,
            top: `${getFloatingPreviewCoords(hoverPreview.x, hoverPreview.y).top}px`,
            zIndex: 99998,
            pointerEvents: 'none',
            userSelect: 'none',
            width: '240px',
            backgroundColor: '#0f172a',
            border: '1px solid rgba(56, 189, 248, 0.45)',
            borderRadius: '12px',
            padding: '10px',
            boxShadow: '0 20px 45px -10px rgba(0, 0, 0, 0.75), 0 0 18px rgba(2, 132, 199, 0.28)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            transition: 'left 0.05s ease-out, top 0.05s ease-out'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
            <span style={{
              background: 'linear-gradient(135deg, #0369a1 0%, #0369a1 100%)',
              color: '#ffffff',
              fontSize: '0.62rem',
              fontWeight: 800,
              padding: '2px 7px',
              borderRadius: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.4px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <i className="fa-solid fa-magnifying-glass-plus" style={{ fontSize: '0.58rem' }}></i>
              Zoom View
            </span>
            <span style={{ color: '#94a3b8', fontSize: '0.62rem', fontWeight: 600 }}>
              Click to Expand
            </span>
          </div>

          <div style={{
            width: '100%',
            height: '145px',
            background: '#020617',
            borderRadius: '8px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '6px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <img loading="lazy" decoding="async"
              src={hoverPreview.src}
              alt={hoverPreview.title}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                transform: 'scale(1.08)',
                transition: 'transform 0.2s ease'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ color: '#ffffff', fontWeight: 800, fontSize: '0.82rem', lineHeight: 1.25 }}>
              {hoverPreview.title}
            </span>
            {hoverPreview.subtitle && (
              <span style={{ color: '#94a3b8', fontSize: '0.68rem', lineHeight: 1.25 }}>
                {hoverPreview.subtitle}
              </span>
            )}
          </div>
        </div>
      )}

      {/* High-Resolution Image Magnifier Lightbox Modal */}
      {magnifiedImage && (
        <div
          className="image-magnifier-overlay animated fadeIn"
          id="image-magnifier-modal-backdrop"
          onClick={() => setMagnifiedImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            cursor: 'zoom-out'
          }}
        >
          <div
            className="image-magnifier-modal animated scaleUp"
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '92vw',
              maxHeight: '90vh',
              background: '#0f172a',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              cursor: 'default'
            }}
          >
            {/* Header bar */}
            <div style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              paddingBottom: '10px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{
                  background: 'var(--brand-primary, #0369a1)',
                  color: '#ffffff',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Enlarged View
                </span>
                <span style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.05rem' }}>
                  {magnifiedImage.title}
                </span>
                {magnifiedImage.subtitle && (
                  <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                    &bull; {magnifiedImage.subtitle}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMagnifiedImage(null)}
                aria-label="Close magnification modal"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#ffffff',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontSize: '1rem',
                  flexShrink: 0
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#ef4444'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'; }}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* High-res Image Container */}
            <div style={{
              position: 'relative',
              maxWidth: '86vw',
              maxHeight: '74vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              borderRadius: '12px',
              background: '#020617',
              padding: '12px'
            }}>
              <img loading="lazy" decoding="async"
                src={magnifiedImage.src}
                alt={magnifiedImage.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '70vh',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.55)',
                  transition: 'transform 0.25s ease'
                }}
              />
            </div>

            {/* Footer with ESC hint */}
            <div style={{ fontSize: '0.78rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <i className="fa-solid fa-circle-info" style={{ color: 'var(--brand-primary, #0369a1)' }}></i>
              Click anywhere outside or press ESC to dismiss preview
            </div>
          </div>
        </div>
      )}

      {/* Order Tracker Modal */}
      <div
        className={`modal-backdrop${trackerOpen ? ' open' : ''}`}
        id="tracker-modal-backdrop"
        onClick={e => e.target === e.currentTarget && closeTracker()}
      >
        <div className="tracker-modal">
          <div className="tracker-header">
            <div className="success-checkmark-circle">
              <i className="fa-solid fa-check"></i>
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {activeOrder?.status === 'delivered' ? 'Delivery Completed!' : 'Order Placed Successfully!'}
            </h3>
            <span className="tracker-order-id" id="tracking-order-id-label">{trackerOrderId}</span>
          </div>
          <div className="tracker-eta-box" style={{ marginTop: '12px', marginBottom: '16px' }}>
            Status: <span className="tracker-eta-val" id="tracking-eta-timer" style={{ color: '#10b981', fontWeight: 700 }}>
              Order Confirmed & Queued for Fleet Dispatch
            </span>
            {(activeOrder?.placedDateTime || activeOrder?.placedTime) && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '0.92rem',
                color: '#0369a1',
                marginTop: '10px',
                fontWeight: 700,
                background: 'rgba(2, 132, 199, 0.08)',
                border: '1px solid rgba(2, 132, 199, 0.2)',
                padding: '10px 16px',
                borderRadius: '8px'
              }}>
                <i className="fa-regular fa-clock" style={{ fontSize: '1.05rem' }}></i>
                <span>{`Order Placed Time: `}<strong>{activeOrder.placedDateTime || activeOrder.placedTime}</strong>{` (آرڈر کا وقت)`}</span>
              </div>
            )}
          </div>

          {activeOrder && (
            <div style={{
              background: 'var(--surface-color, #ffffff)',
              border: '1px solid var(--border-color, #e2e8f0)',
              borderRadius: '10px',
              padding: '14px 16px',
              marginBottom: '16px',
              textAlign: 'left',
              fontSize: '0.88rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted, #64748b)' }}>Destination:</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary, #0f172a)', textAlign: 'right', maxWidth: '65%' }}>{activeOrder.address}</span>
              </div>
              {activeOrder.itemsSummary && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted, #64748b)' }}>Items:</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary, #0f172a)', textAlign: 'right', maxWidth: '65%' }}>{activeOrder.itemsSummary}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-color, #e2e8f0)', paddingTop: '8px', marginTop: '6px' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary, #0f172a)' }}>Total Bill:</span>
                <span style={{ fontWeight: 800, color: '#10b981', fontSize: '1.05rem' }}>{`Rs. ${activeOrder.total?.toLocaleString()}`}</span>
              </div>
            </div>
          )}

          {generatedWaUrl && (
            <div style={{ marginTop: '12px', marginBottom: '12px' }}>
              <a
                href={generatedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '14px 20px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)',
                  cursor: 'pointer'
                }}
              >
                <i className="fa-brands fa-whatsapp" style={{ fontSize: '1.35rem' }}></i>
                Proceed to WhatsApp Dispatch (واٹس ایپ پر آرڈر بھیجیں)
              </a>
            </div>
          )}
          {GOOGLE_REVIEW_ENABLED && (
            <div
              id="google-review-card"
              style={{
                marginTop: '16px',
                padding: '14px 16px',
                borderRadius: '10px',
                background: 'linear-gradient(180deg, #f8fbff 0%, #ffffff 100%)',
                border: '1px solid rgba(26, 115, 232, 0.22)',
                textAlign: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 800, fontSize: '0.98rem', color: 'var(--text-primary, #0f172a)' }}>
                <i className="fa-brands fa-google" style={{ color: '#4285F4' }}></i>
                {REVIEW_PROMPT.title}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted, #475569)', margin: '6px 0 12px', lineHeight: 1.45 }}>
                {REVIEW_PROMPT.subtitle}
              </div>
              <a
                id="google-review-cta"
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '9px',
                  backgroundColor: '#1a73e8',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  padding: '12px 22px',
                  borderRadius: '9px',
                  textDecoration: 'none',
                  width: '100%'
                }}
              >
                <i className="fa-solid fa-star" style={{ fontSize: '0.9rem' }}></i>
                {REVIEW_PROMPT.cta}
              </a>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #94a3b8)', marginTop: '9px' }}>
                {REVIEW_PROMPT.note}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-ghost"
              id="download-invoice-pdf-btn"
              style={{ flex: 1, fontSize: '0.88rem' }}
              onClick={handleInvoiceDownload}
            >
              <i className="fa-solid fa-file-pdf" style={{ marginRight: '7px' }}></i>
              Download Invoice PDF
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-ghost"
              id="close-tracker-btn"
              style={{ flex: 1, fontSize: '0.88rem' }}
              onClick={closeTracker}
            >
              Close (بند کریں)
            </button>

            <button
              type="button"
              className="btn btn-primary"
              id="track-order-reset-btn"
              style={{ flex: 1, fontSize: '0.88rem' }}
              onClick={resetOrder}
            >
              Place Another Order (نیا آرڈر)
            </button>
          </div>
        </div>
      </div>







      {/* Global AI & Search Engine Directory Index */}

      {/* Truck Button Styles + Custom Category Selector styles */}
      <style>{`
        .category-selector-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }
        @media (max-width: 768px) {
          .category-selector-grid {
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr));
            gap: 10px;
          }
        }
        .mobile-order-summary-preview {
          display: none;
        }
        @media (max-width: 991px) {
          .mobile-order-summary-preview {
            display: block !important;
          }
        }
        @media (max-width: 576px) {
          .stepper-wrap {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 8px !important;
          }
          .stepper-delivery-badge {
            margin-left: 0 !important;
            width: 100%;
          }
        }
        .category-card {
          background-color: var(--bg-primary, #ffffff);
          border: 2px solid var(--border-color, #e2e8f0);
          border-radius: var(--radius-sm, 12px);
          padding: 18px 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }
        .category-card:hover {
          border-color: var(--brand-primary, #0369a1);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
        }
        .category-card:hover img {
          transform: scale(1.04);
        }
        .fuel-img-frame, .target-img-frame {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .fuel-img-frame:hover, .target-img-frame:hover {
          border-color: var(--brand-primary, #0369a1) !important;
          box-shadow: 0 4px 12px rgba(2, 132, 199, 0.15) !important;
        }
        @keyframes scaleUp {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .scaleUp {
          animation: scaleUp 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .category-card.active {
          border-color: var(--accent-color, #0ea5e9);
          box-shadow: 0 4px 12px rgba(14, 165, 233, 0.08);
          background-color: var(--brand-petrol, #f0f9ff);
        }
        .category-header {
          display: flex;
          align-items: center;
          gap: 14px;
          cursor: pointer;
          user-select: none;
        }
        .category-checkbox {
          font-size: 1.4rem;
          color: var(--text-secondary, #64748b);
          transition: color 0.2s;
        }
        .category-card.active .category-checkbox {
          color: var(--accent-color, #0ea5e9);
        }
        .category-title-area {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .category-name {
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--text-primary, #0b1329);
        }
        .category-desc {
          font-size: 0.82rem;
          color: var(--text-secondary, #64748b);
        }
        .category-body {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid rgba(226, 232, 240, 0.6);
        }
        .fuel-selector-mini {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .fuel-card-mini {
          background-color: var(--bg-primary, #ffffff);
          border: 2px solid var(--border-color, #e2e8f0);
          border-radius: 8px;
          padding: 12px 8px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .fuel-card-mini:hover {
          border-color: var(--text-secondary, #64748b);
        }
        .fuel-card-mini.active {
          background-color: var(--accent-color, #0ea5e9);
          border-color: var(--accent-color, #0ea5e9);
          color: #ffffff;
          box-shadow: 0 4px 8px rgba(14, 165, 233, 0.25);
        }
        .fuel-card-mini.active .fuel-name-mini {
          color: #ffffff;
        }
        .fuel-card-mini.active .fuel-price-mini {
          color: rgba(255, 255, 255, 0.9);
        }
        .fuel-name-mini {
          font-weight: 800;
          font-size: 0.9rem;
          color: var(--text-primary, #0b1329);
        }
        .fuel-price-mini {
          font-size: 0.78rem;
          color: var(--text-secondary, #64748b);
          margin-top: 2px;
        }
        .info-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 20px;
        }
        .info-badge.success {
          background-color: #d1fae5;
          color: #065f46;
        }
        .quantity-config-card {
          background-color: var(--bg-primary, #ffffff);
          border: 2px solid var(--border-color, #e2e8f0);
          border-radius: var(--radius-sm, 12px);
          padding: 20px;
          box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,0.05));
        }
        .quantity-config-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          border-bottom: 1.5px solid rgba(226, 232, 240, 0.6);
          padding-bottom: 10px;
        }
        .config-title {
          font-weight: 800;
          font-size: 1rem;
          color: var(--text-primary, #0b1329);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .config-unit {
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--accent-color, #0ea5e9);
          text-transform: uppercase;
          background-color: rgba(14, 165, 233, 0.08);
          padding: 4px 10px;
          border-radius: 6px;
        }
        .icon-spacing {
          margin-right: 6px;
        }
        .animated {
          animation-duration: 0.35s;
          animation-fill-mode: both;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fadeIn {
          animation-name: fadeIn;
        }

        .truck-button {
          --color: #fff; --background: #2B3044; --tick: #16BF78; --base: #0D0F18;
          --wheel: #2B3044; --wheel-inner: #646B8C; --wheel-dot: #fff;
          --back: #6D58FF; --back-inner: #362A89; --back-inner-shadow: #2D246B;
          --front: #A6ACCD; --front-shadow: #535A79; --front-light: #FFF8B1;
          --window: #2B3044; --window-shadow: #404660; --street: #646B8C;
          --street-fill: #404660; --box: #DCB97A; --box-shadow: #B89B66;
          padding: 12px 0; width: 100%; max-width: 360px; cursor: pointer;
          text-align: center; position: relative; border: none; outline: none;
          color: var(--color); background: var(--background);
          border-radius: var(--br, 15px); -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent; transform-style: preserve-3d;
          transform: rotateX(var(--rx, 0deg)) translateZ(0);
          transition: transform .5s, border-radius .3s linear var(--br-d, 0s);
          font-family: 'Inter', sans-serif; margin: 0 auto; display: inline-block;
          height: 54px; line-height: 30px; font-size: 1.05rem;
        }
        .truck-button:before, .truck-button:after {
          content: ''; position: absolute; left: 0; top: 0; width: 100%; height: 6px;
          display: block; background: var(--b, var(--street));
          transform-origin: 0 100%; transform: rotateX(90deg) scaleX(var(--sy, 1));
          border-radius: 0 0 8px 8px;
        }
        .truck-button:after { --sy: var(--progress, 0); --b: var(--street-fill); }
        .truck-button .default, .truck-button .success { display: block; font-weight: 600; font-size: 16px; line-height: 28px; opacity: var(--o, 1); transition: opacity .3s; }
        .truck-button .success { --o: 0; position: absolute; top: 12px; left: 0; right: 0; }
        .truck-button .success svg { width: 12px; height: 10px; display: inline-block; vertical-align: top; fill: none; margin: 7px 0 0 12px; stroke: var(--tick); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 16px; stroke-dashoffset: var(--offset, 16px); transition: stroke-dashoffset .4s ease .45s; }
        .truck-button .truck { position: absolute; width: 72px; height: 28px; transform: rotateX(90deg) translate3d(var(--truck-x, 4px), calc(var(--truck-y-n, -26) * 1px), 12px); }
        .truck-button .truck:before, .truck-button .truck:after { content: ''; position: absolute; bottom: -6px; left: var(--l, 18px); width: 10px; height: 10px; border-radius: 50%; z-index: 2; box-shadow: inset 0 0 0 2px var(--wheel), inset 0 0 0 4px var(--wheel-inner); background: var(--wheel-dot); transform: translateY(calc(var(--truck-y) * -1px)) translateZ(0); }
        .truck-button .truck:after { --l: 54px; }
        .truck-button .truck .wheel, .truck-button .truck .wheel:before { position: absolute; bottom: var(--b, -6px); left: var(--l, 6px); width: 10px; height: 10px; border-radius: 50%; background: var(--wheel); transform: translateZ(0); }
        .truck-button .truck .wheel { transform: translateY(calc(var(--truck-y) * -1px)) translateZ(0); }
        .truck-button .truck .wheel:before { --l: 35px; --b: 0; content: ''; }
        .truck-button .truck .front, .truck-button .truck .back, .truck-button .truck .box { position: absolute; }
        .truck-button .truck .back { left: 0; bottom: 0; z-index: 1; width: 47px; height: 28px; border-radius: 1px 1px 0 0; background: linear-gradient(68deg, var(--back-inner) 0%, var(--back-inner) 22%, var(--back-inner-shadow) 22.1%, var(--back-inner-shadow) 100%); }
        .truck-button .truck .back:before, .truck-button .truck .back:after { content: ''; position: absolute; }
        .truck-button .truck .back:before { left: 11px; top: 0; right: 0; bottom: 0; z-index: 2; border-radius: 0 1px 0 0; background: var(--back); }
        .truck-button .truck .back:after { border-radius: 1px; width: 73px; height: 2px; left: -1px; bottom: -2px; background: var(--base); }
        .truck-button .truck .front { left: 47px; bottom: -1px; height: 22px; width: 24px; clip-path: polygon(55% 0, 72% 44%, 100% 58%, 100% 100%, 0 100%, 0 0); background: linear-gradient(84deg, var(--front-shadow) 0%, var(--front-shadow) 10%, var(--front) 12%, var(--front) 100%); }
        .truck-button .truck .front:before, .truck-button .truck .front:after { content: ''; position: absolute; }
        .truck-button .truck .front:before { width: 7px; height: 8px; left: 7px; top: 2px; clip-path: polygon(0 0, 60% 0%, 100% 100%, 0% 100%); background: linear-gradient(59deg, var(--window) 0%, var(--window) 57%, var(--window-shadow) 55%, var(--window-shadow) 100%); }
        .truck-button .truck .front:after { width: 3px; height: 2px; right: 0; bottom: 3px; background: var(--front-light); }
        .truck-button .truck .box { width: 13px; height: 13px; right: 56px; bottom: 0; z-index: 1; border-radius: 1px; overflow: hidden; transform: translate(calc(var(--box-x, -24) * 1px), calc(var(--box-y, -6) * 1px)) scale(var(--box-s, .5)); opacity: var(--box-o, 0); background: linear-gradient(68deg, var(--box) 0%, var(--box) 50%, var(--box-shadow) 50.2%, var(--box-shadow) 100%); background-size: 250% 100%; background-position-x: calc(var(--bx, 0) * 1%); }
        .truck-button .truck .box:before { content: ''; position: absolute; background: rgba(255,255,255,.2); left: 0; right: 0; top: 6px; height: 1px; }
        .truck-button .truck .box:after { content: width: 6px; left: 100%; top: 0; bottom: 0; background: var(--back); transform: translateX(calc(var(--hx, 0) * 1px)); }
        .truck-button.animation { --rx: -90deg; --br: 0; }
        .truck-button.animation .default { --o: 0; }
        .truck-button.animation.done { --rx: 0deg; --br: 15px; --br-d: .2s; }
        .truck-button.animation.done .success { --o: 1; --offset: 0; }
        .button-wrapper { display: flex; justify-content: center; width: 100%; margin-top: 8px; }

        /* Official Order Invoice Modal Styles */
        .invoice-modal-backdrop {
          z-index: 1200;
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(8px);
          overflow-y: auto;
          padding: 24px 12px;
          display: none;
        }
        .invoice-modal-backdrop.open {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .invoice-modal-dialog {
          background: #ffffff;
          border-radius: 16px;
          max-width: 720px;
          width: 100%;
          margin: auto;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
          overflow-y: auto;
          max-height: 92vh;
          animation: modalScaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes modalScaleUp {
          from { transform: scale(0.96); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        /* Post-Order Dispatch & PDF Download Hero Banner */
        .post-order-dispatch-banner {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #ffffff;
          padding: 22px 24px;
          border-bottom: 2px solid #0369a1;
          position: relative;
        }
        .post-order-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.35);
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .post-order-heading {
          font-size: 1.3rem;
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 6px 0;
          letter-spacing: -0.01em;
        }
        .post-order-sub {
          font-size: 0.86rem;
          color: #94a3b8;
          margin: 0 0 16px 0;
          line-height: 1.5;
        }
        .post-order-cta-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 600px) {
          .post-order-cta-grid {
            grid-template-columns: 1fr;
          }
        }
        .btn-order-flow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px 18px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          border: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
        }
        .btn-flow-pdf {
          background: linear-gradient(135deg, #0369a1 0%, #0369a1 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(2, 132, 199, 0.4);
        }
        .btn-flow-pdf:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(2, 132, 199, 0.5);
          background: linear-gradient(135deg, #0369a1 0%, #075985 100%);
        }
        .btn-flow-pdf:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .btn-flow-wa {
          background: linear-gradient(135deg, #25D366 0%, #1ea952 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.35);
        }
        .btn-flow-wa:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.45);
          background: linear-gradient(135deg, #1ea952 0%, #15803d 100%);
        }
        .wa-redirect-notice {
          margin-top: 14px;
          background: rgba(37, 211, 102, 0.12);
          border: 1px solid rgba(37, 211, 102, 0.35);
          border-radius: 10px;
          padding: 10px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }
        .wa-redirect-content {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: #a7f3d0;
          font-weight: 600;
        }
        .wa-redirect-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .btn-wa-redirect-now {
          background: #25D366;
          color: #0f172a;
          border: none;
          font-weight: 800;
          font-size: 0.78rem;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .btn-wa-redirect-cancel {
          background: transparent;
          color: #cbd5e1;
          border: 1px solid rgba(255, 255, 255, 0.2);
          font-weight: 600;
          font-size: 0.76rem;
          padding: 5px 10px;
          border-radius: 6px;
          cursor: pointer;
        }
        .btn-wa-redirect-cancel:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.4);
        }

        .invoice-modal-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #0f172a;
          color: #ffffff;
          padding: 12px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
          gap: 10px;
        }
        .invoice-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          background: rgba(56, 189, 248, 0.15);
          color: #38bdf8;
          border: 1px solid rgba(56, 189, 248, 0.3);
          padding: 4px 10px;
          border-radius: 20px;
        }
        .invoice-action-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .btn-invoice-action {
          padding: 7px 14px;
          font-size: 0.82rem;
          font-weight: 700;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
          border: none;
        }
        .btn-invoice-action.btn-pdf {
          background: linear-gradient(135deg, #0369a1 0%, #0369a1 100%);
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(2, 132, 199, 0.35);
        }
        .btn-invoice-action.btn-pdf:hover:not(:disabled) {
          background: linear-gradient(135deg, #0369a1 0%, #075985 100%);
        }
        .btn-invoice-action.btn-wa {
          background: #25D366;
          color: #ffffff;
        }
        .btn-invoice-action.btn-wa:hover {
          background: #1ea952;
        }
        .btn-invoice-action.btn-print {
          background: rgba(255, 255, 255, 0.12);
          color: #f1f5f9;
        }
        .btn-invoice-action.btn-print:hover {
          background: rgba(255, 255, 255, 0.22);
        }
        .btn-invoice-action.btn-close {
          background: transparent;
          color: #94a3b8;
          font-size: 1.15rem;
          padding: 6px 10px;
        }
        .btn-invoice-action.btn-close:hover {
          color: #ffffff;
        }

        .invoice-modal-bottom-actions {
          background: #0f172a;
          padding: 16px 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 600px) {
          .invoice-modal-bottom-actions {
            grid-template-columns: 1fr;
          }
        }

        /* Post-Order Dispatch Hero Banner */
        .post-order-countdown-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(2, 132, 199, 0.12);
          border: 1.5px solid rgba(2, 132, 199, 0.35);
          color: #0369a1;
          font-size: 0.88rem;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 24px;
          margin-bottom: 12px;
        }
        .post-order-countdown-pill strong {
          color: #0f172a;
          font-size: 0.95rem;
          font-family: monospace;
          background: #ffffff;
          padding: 2px 8px;
          border-radius: 6px;
          border: 1px solid rgba(2, 132, 199, 0.25);
        }

        /* Printable Invoice Container */
        .invoice-printable {
          padding: 30px 32px;
          background: #ffffff;
          color: #0f172a;
        }
        .inv-header-executive {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #0369a1;
          padding-bottom: 18px;
          margin-bottom: 20px;
          gap: 16px;
          flex-wrap: wrap;
        }
        .inv-brand-section {
          flex: 1;
          min-width: 280px;
        }
        .inv-gov-badge {
          font-size: 0.68rem;
          font-weight: 800;
          color: #0369a1;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-top: 4px;
        }
        .inv-creds-strip {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          font-size: 0.72rem;
          color: #475569;
          margin-top: 6px;
          background: #f1f5f9;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          display: inline-flex;
        }
        .inv-doc-meta-section {
          text-align: right;
          min-width: 180px;
        }
        .inv-doc-title {
          font-size: 0.72rem;
          font-weight: 900;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .inv-status-pill-wrap {
          margin-top: 6px;
        }
        .inv-logo-title {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .inv-logo-icon {
          width: 30px;
          height: 30px;
          background: #0369a1;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          font-size: 0.95rem;
        }
        .inv-title {
          margin: 0;
          font-size: 1.45rem;
          font-weight: 900;
          color: #0f172a;
          letter-spacing: 0.04em;
        }
        .inv-subtitle {
          margin: 3px 0 0 0;
          font-size: 0.8rem;
          font-weight: 700;
          color: #0369a1;
        }
        .inv-address-line, .inv-contact-line {
          margin: 6px 0 0 0;
          font-size: 0.75rem;
          color: #64748b;
        }
        .inv-number-pill {
          font-size: 1.15rem;
          font-weight: 900;
          color: #0369a1;
          font-family: monospace;
          margin: 3px 0;
        }
        .inv-meta-row {
          font-size: 0.76rem;
          color: #64748b;
          margin-top: 3px;
        }
        .inv-meta-row strong {
          color: #0f172a;
        }
        .status-confirmed {
          color: #10b981 !important;
          background: #ecfdf5;
          padding: 3px 10px;
          border-radius: 6px;
          display: inline-block;
          font-weight: 800;
          font-size: 0.76rem;
          border: 1px solid #a7f3d0;
        }
        .inv-parties-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 22px;
        }
        .inv-party-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 12px 16px;
        }
        .inv-party-label {
          font-size: 0.67rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 5px;
        }
        .inv-party-name {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 4px;
        }
        .inv-party-detail {
          font-size: 0.76rem;
          color: #475569;
          margin-top: 3px;
          line-height: 1.45;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .inv-party-detail i {
          color: #0369a1;
          width: 14px;
        }
        .inv-table-wrapper {
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 18px;
        }
        .inv-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.82rem;
        }
        .inv-table th {
          background: #f1f5f9;
          padding: 10px 14px;
          font-weight: 700;
          color: #334155;
          border-bottom: 1px solid #cbd5e1;
        }
        .inv-table td {
          padding: 10px 14px;
          border-bottom: 1px solid #e2e8f0;
          color: #1e293b;
        }
        .inv-table tr:last-child td {
          border-bottom: none;
        }
        .inv-item-name {
          font-weight: 700;
          color: #0f172a;
        }
        .inv-item-spec {
          font-size: 0.72rem;
          color: #64748b;
          margin-top: 2px;
        }
        .inv-words-banner {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 8px;
          padding: 10px 14px;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .words-badge {
          font-size: 0.68rem;
          font-weight: 800;
          color: #15803d;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .words-text {
          font-size: 0.82rem;
          font-weight: 700;
          color: #166534;
          font-style: italic;
        }
        .inv-summary-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        .inv-compliance-badge {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 10px;
          padding: 12px 14px;
        }
        .inv-stamp-box {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .inv-stamp-box i {
          font-size: 1.3rem;
          color: #16a34a;
          margin-top: 2px;
        }
        .inv-stamp-box strong {
          font-size: 0.76rem;
          color: #15803d;
          display: block;
          margin-bottom: 3px;
        }
        .inv-stamp-box p {
          margin: 0;
          font-size: 0.7rem;
          color: #166534;
          line-height: 1.4;
        }
        .inv-hash-reference {
          margin-top: 8px;
          font-size: 0.68rem;
          color: #64748b;
          font-family: monospace;
          background: rgba(255, 255, 255, 0.7);
          padding: 3px 8px;
          border-radius: 4px;
          display: inline-block;
        }
        .inv-totals-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 10px 14px;
        }
        .inv-total-line {
          display: flex;
          justify-content: space-between;
          padding: 4px 0;
          font-size: 0.78rem;
          color: #475569;
        }
        .inv-total-line.grand-total-line {
          border-top: 2px solid #0369a1;
          margin-top: 6px;
          padding-top: 8px;
          font-size: 1rem;
          font-weight: 900;
          color: #0369a1;
        }
        .grand-amount {
          font-size: 1.1rem;
          color: #0369a1;
        }
        .inv-footer-note {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 14px;
          border-top: 1px dashed #cbd5e1;
          font-size: 0.7rem;
          color: #64748b;
          flex-wrap: wrap;
          gap: 14px;
        }
        .order-verified-banner {
          background: linear-gradient(135deg, #064e3b 0%, #065f46 100%);
          color: #ffffff;
          border-radius: 12px;
          padding: 14px 18px;
          margin-bottom: 24px;
          box-shadow: 0 6px 22px rgba(6, 78, 59, 0.25);
          border: 1px solid #10b981;
          animation: fadeIn 0.3s ease;
        }
        .verified-banner-inner {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .verified-banner-icon {
          font-size: 1.8rem;
          color: #34d399;
          flex-shrink: 0;
        }
        .verified-banner-text {
          flex: 1;
        }
        .verified-banner-title {
          font-size: 0.95rem;
          font-weight: 800;
          letter-spacing: 0.03em;
          color: #ecfdf5;
        }
        .verified-banner-desc {
          font-size: 0.78rem;
          color: #a7f3d0;
          margin-top: 3px;
          line-height: 1.4;
        }
        .verified-banner-close {
          background: rgba(255, 255, 255, 0.15);
          border: none;
          color: #ffffff;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s;
        }
        .verified-banner-close:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        .inv-dual-verify-card {
          display: flex;
          align-items: stretch;
          gap: 10px;
          flex-wrap: wrap;
        }
        .inv-verify-subcard {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .inv-qr-card {
          width: 108px;
        }
        .inv-barcode-subcard {
          min-width: 220px;
          max-width: 270px;
          flex: 1;
        }
        .inv-barcode-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          min-width: 220px;
          max-width: 280px;
        }
        .inv-barcode-header {
          font-size: 0.62rem;
          font-weight: 800;
          color: #0369a1;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 5px;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .inv-qr-svg-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ffffff;
          padding: 3px;
          border-radius: 4px;
          border: 1px solid #cbd5e1;
          width: 88px;
          height: 88px;
        }
        .inv-qr-svg-wrap svg {
          width: 100%;
          height: 100%;
          display: block;
        }
        .inv-barcode-svg-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          background: #ffffff;
          padding: 3px 6px;
          border-radius: 4px;
          border: 1px solid #cbd5e1;
        }
        .inv-barcode-svg-wrap svg {
          max-width: 100%;
          height: auto;
          display: block;
        }
        .barcode-caption {
          font-size: 0.58rem;
          color: #64748b;
          margin-top: 4px;
          letter-spacing: 0.01em;
        }
        .inv-digital-sign {
          text-align: right;
          max-width: 320px;
        }
        .inv-cert-badge {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 4px;
          padding: 3px 8px;
          font-size: 0.65rem;
          font-weight: 800;
          color: #166534;
          margin-bottom: 5px;
          display: inline-block;
        }
        .sign-line {
          display: block;
          font-weight: 700;
          color: #0f172a;
        }
        .sign-company {
          font-size: 0.66rem;
          color: #64748b;
        }
        .sign-depot {
          display: block;
          font-size: 0.6rem;
          color: #64748b;
          margin-top: 2px;
        }
        .sign-legal {
          display: block;
          font-size: 0.58rem;
          color: #94a3b8;
          margin-top: 2px;
        }

        /* Print Media Styles for PDF Export */
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-order-invoice, #printable-order-invoice * {
            visibility: visible;
          }
          #printable-order-invoice {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            margin: 0 !important;
            padding: 24px !important;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
          .inv-table th {
            background: #e2e8f0 !important;
            color: #000000 !important;
          }
        }

        @media (max-width: 640px) {
          .inv-parties-grid, .inv-summary-container {
            grid-template-columns: 1fr;
          }
          .invoice-printable {
            padding: 16px 12px;
          }
          .invoice-modal-dialog {
            margin: 8px auto;
            max-height: 94vh;
            border-radius: 12px;
          }
          .invoice-modal-actions {
            padding: 10px 14px;
          }
          .invoice-action-buttons {
            gap: 6px;
          }
          .inv-header-executive {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .inv-brand-section {
            min-width: 100%;
          }
          .inv-doc-meta-section {
            text-align: left;
            min-width: 100%;
            margin-top: 6px;
            padding-top: 10px;
            border-top: 1px dashed #cbd5e1;
          }
          .inv-dual-verify-card {
            flex-direction: column;
            width: 100%;
            gap: 12px;
          }
          .inv-qr-card, .inv-barcode-subcard, .inv-barcode-card {
            width: 100% !important;
            max-width: 100% !important;
            min-width: unset !important;
          }
          .inv-digital-sign {
            text-align: left;
            max-width: 100%;
            margin-top: 12px;
          }
          .inv-table-wrapper {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
          }
          .inv-table {
            min-width: 440px;
          }
        }

        @media (max-width: 576px) {
          .tracker-modal {
            max-height: 92vh;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            padding: 20px 14px;
            width: 95% !important;
            margin: auto;
          }
          .tracker-eta-box {
            font-size: 0.82rem;
            padding: 10px 12px;
          }
          .tracker-timeline {
            padding-left: 28px;
          }
          .step-node {
            width: 26px;
            height: 26px;
            font-size: 0.78rem;
            left: -28px;
          }
          .tracker-progress-line {
            left: 12px;
          }
        }

        .cursor-magnifier-float-preview {
          animation: popInCursorFloat 0.16s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes popInCursorFloat {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(6px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @media (max-width: 768px) {
          .cursor-magnifier-float-preview {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
