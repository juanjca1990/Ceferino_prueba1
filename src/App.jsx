import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
// declaracion de ruta de imagenes
import colectivoImage from '../imagenes/imagen_principal.webp'
import unit1Image from '../imagenes/unidades/unidad1.webp'
import unit2Image from '../imagenes/unidades/unidad2.webp'
import unit3Image from '../imagenes/unidades/unidad3.webp'
import unit4Image from '../imagenes/unidades/unidad4.webp'
import unit5Image from '../imagenes/unidades/unidad5.webp'
import comfort1Image from '../imagenes/confort/butacas1.webp'
import comfort2Image from '../imagenes/confort/butacas2.webp'
import comfort3Image from '../imagenes/confort/butacas3.webp'
import comfort4Image from '../imagenes/confort/butacas4.webp'
import comfort5Image from '../imagenes/confort/butacas5.webp'
import comfort6Image from '../imagenes/confort/butacas6.webp'
import fleetRangeImage from '../imagenes/unidades.webp'
import accessibilityVideo from '../imagenes/movreducida.mp4'
import onboardService1 from '../imagenes/servicios/servicio1.webp'
import onboardService2 from '../imagenes/servicios/servicio2.webp'
import onboardService3 from '../imagenes/servicios/servicio3.webp'
import onboardService4 from '../imagenes/servicios/servicio4.webp'
import confidenceImage from '../imagenes/confianza.webp'
import ceferinoLogo from '../imagenes/logo_cefe1.webp'
import ceferinoTravelLogo from '../imagenes/logo_cefe2.webp'
import santiniaLogo from '../imagenes/santinia.webp'
// fin declaracion de ruta de imagenes

import './App.css'

const currentYear = new Date().getFullYear()
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const OTP_LIFETIME_MS = 5 * 60 * 1000
const MAX_OTP_ATTEMPTS = 3

function generateOtp() {
  const range = 900000
  const maxValue = Math.floor(0x100000000 / range) * range
  const randomValue = new Uint32Array(1)

  do {
    window.crypto.getRandomValues(randomValue)
  } while (randomValue[0] >= maxValue)

  return String(100000 + (randomValue[0] % range))
}

// declaraciones de textos "ALT" de imagenes
const unitPhotos = [
  { image: unit1Image, alt: 'Unidad 1 de la flota de Ceferino'},
  { image: unit2Image, alt: 'Unidad 2 de la flota de Ceferino'},
  { image: unit3Image, alt: 'Unidad 3 de la flota de Ceferino'},
  { image: unit4Image,alt: 'Unidad 4 de la flota de Ceferino'},
  { image: unit5Image, alt: 'Unidad 5 de la flota de Ceferino'},
]

const comfortPhotos = [
  { image: comfort1Image, alt: 'Butacas del interior del colectivo' },
  { image: comfort2Image, alt: 'Interior y asientos del colectivo' },
  { image: comfort3Image, alt: 'Detalle del espacio de las butacas' },
  { image: comfort4Image, alt: 'Asientos confortables para el viaje' },
  { image: comfort5Image, alt: 'Butacas y pasillo del colectivo' },
  { image: comfort6Image, alt: 'Interior del colectivo Ceferino' },
]

const onboardServices = [
  { image: onboardService1, title: 'Conexion a bordo', alt: 'Pasajera usando una computadora portátil en su asiento'},
  { image: onboardService2, title: 'Conector de carga a tus manos', alt: 'Conector ubicado junto a una butaca'},
  { image: onboardService3, title: 'Bebidas a bordo',alt: 'Dispensadores de bebidas entre las butacas'},
  { image: onboardService4, title: 'Entretenimiento',alt: 'Pantallas de entretenimiento frente a las butacas'},
]

// fin declaraciones de textos "ALT" de imagenes

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.4 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20l.9-4.6a8.5 8.5 0 1 1 16.5-3.8Z" />
      <path d="M8.2 7.9c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.4-.1.6.4.8 1 1.4 1.8 1.9.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.4-.8 1.7-.5.3-1.1.4-1.8.2-1.1-.3-2.4-1-3.5-2.1-1.1-1-1.9-2.3-2.2-3.4-.3-.8-.1-1.5.1-2.2Z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg
      aria-hidden="true"
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M13.7 22v-8h2.7l.4-3.1h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.6V14h2.7v8h3.4Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function SplitText({ text, className = '' }) {
  const textRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = textRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <span
      className={`split-text${isVisible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      ref={textRef}
    >
      <span className="split-accessible">{text}</span>
      <span aria-hidden="true" className="split-visual">
        {text.split(/\s+/).map((word, wordIndex) => (
          <span
            className="split-word"
            key={`${word}-${wordIndex}`}
            style={{ '--word-index': wordIndex }}
          >
            {Array.from(word).map((character, characterIndex) => (
              <span
                className="split-character"
                key={`${character}-${characterIndex}`}
                style={{ '--character-index': characterIndex }}
              >
                {character}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [contactStep, setContactStep] = useState('form')
  const [otp, setOtp] = useState('')
  const [otpCode, setOtpCode] = useState(null)
  const [otpExpiresAt, setOtpExpiresAt] = useState(null)
  const [otpAttempts, setOtpAttempts] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [isSending, setIsSending] = useState(false)
  const [contactStatus, setContactStatus] = useState({
    type: '',
    message: '',
  })
  const fleetGalleryRef = useRef(null)
  const comfortGalleryRef = useRef(null)
  const onboardGalleryRef = useRef(null)
  const photoTriggerRef = useRef(null)
  const photoViewerCloseRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (contactStep !== 'otp' || !otpExpiresAt) return undefined

    const updateCountdown = () => {
      setSecondsLeft(Math.max(0, Math.ceil((otpExpiresAt - Date.now()) / 1000)))
    }

    updateCountdown()
    const intervalId = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(intervalId)
  }, [contactStep, otpExpiresAt])

  useEffect(() => {
    if (!selectedPhoto) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    photoViewerCloseRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      if (photoTriggerRef.current?.isConnected) photoTriggerRef.current.focus()
    }
  }, [selectedPhoto])

  const scrollGallery = (galleryRef, direction) => {
    const gallery = galleryRef.current
    if (!gallery) return

    const maxScrollLeft = gallery.scrollWidth - gallery.clientWidth
    if (direction > 0 && gallery.scrollLeft >= maxScrollLeft - 1) {
      gallery.scrollTo({ left: 0, behavior: 'instant' })
      return
    }

    const firstPhoto = gallery.querySelector('.fleet-photo')
    const gap = Number.parseFloat(getComputedStyle(gallery).gap) || 0
    const distance = firstPhoto
      ? firstPhoto.getBoundingClientRect().width + gap
      : gallery.clientWidth

    gallery.scrollBy({
      left: distance * direction,
      behavior: 'smooth',
    })
  }

  const handleContactFieldChange = (event) => {
    const { name, value } = event.target
    setContactForm((current) => ({ ...current, [name]: value }))
    setContactStatus({ type: '', message: '' })
  }

  const getEmailJsConfig = () => {
    const config = {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      otpTemplateId: import.meta.env.VITE_EMAILJS_OTP_TEMPLATE_ID,
      contactTemplateId: import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    }

    return Object.values(config).every(Boolean) ? config : null
  }

  const handleRequestOtp = async (event) => {
    event.preventDefault()
    setContactStatus({ type: '', message: '' })

    const name = contactForm.name.trim()
    const email = contactForm.email.trim()
    const message = contactForm.message.trim()

    if (!name || !email || !message) {
      setContactStatus({
        type: 'error',
        message: 'Completá tu nombre, email y mensaje.',
      })
      return
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      setContactStatus({
        type: 'error',
        message: 'Ingresá una dirección de email válida.',
      })
      return
    }

    const config = getEmailJsConfig()
    if (!config) {
      setContactStatus({
        type: 'error',
        message: 'El formulario no está configurado. Intentá nuevamente más tarde.',
      })
      return
    }

    setIsSending(true)
    try {
      const code = generateOtp()
      await emailjs.send(
        config.serviceId,
        config.otpTemplateId,
        {
          to_email: email,
          to_name: name,
          otp_code: code,
          expires_in_minutes: '5',
        },
        config.publicKey,
      )

      setOtpCode(code)
      setOtpExpiresAt(Date.now() + OTP_LIFETIME_MS)
      setOtpAttempts(0)
      setOtp('')
      setContactStep('otp')
      setContactStatus({
        type: 'success',
        message: `Enviamos un código de verificación a ${email}.`,
      })
    } catch (error) {
      console.error('No se pudo enviar el código de verificación:', error)
      setContactStatus({
        type: 'error',
        message: 'No pudimos enviar el código. Revisá tu email e intentá nuevamente.',
      })
    } finally {
      setIsSending(false)
    }
  }

  const handleVerifyOtp = async (event) => {
    event.preventDefault()
    setContactStatus({ type: '', message: '' })

    if (!otpCode || !otpExpiresAt || Date.now() >= otpExpiresAt) {
      setOtpCode(null)
      setContactStatus({
        type: 'error',
        message: 'El código venció. Volvé al formulario para solicitar uno nuevo.',
      })
      return
    }

    if (otpAttempts >= MAX_OTP_ATTEMPTS) {
      setContactStatus({
        type: 'error',
        message: 'Se agotaron los intentos. Volvé al formulario para solicitar otro código.',
      })
      return
    }

    if (!/^\d{6}$/.test(otp)) {
      setContactStatus({
        type: 'error',
        message: 'Ingresá el código de 6 dígitos.',
      })
      return
    }

    if (otp !== otpCode) {
      const failedAttempts = otpAttempts + 1
      setOtpAttempts(failedAttempts)
      if (failedAttempts >= MAX_OTP_ATTEMPTS) setOtpCode(null)
      setContactStatus({
        type: 'error',
        message:
          failedAttempts >= MAX_OTP_ATTEMPTS
            ? 'Se agotaron los intentos. Volvé al formulario para solicitar otro código.'
            : `El código no coincide. Te quedan ${MAX_OTP_ATTEMPTS - failedAttempts} intentos.`,
      })
      return
    }

    const config = getEmailJsConfig()
    if (!config) {
      setContactStatus({
        type: 'error',
        message: 'El formulario no está configurado. Intentá nuevamente más tarde.',
      })
      return
    }

    setIsSending(true)
    try {
      await emailjs.send(
        config.serviceId,
        config.contactTemplateId,
        {
          to_email: 'ceferinotransportes@gmail.com',
          from_name: contactForm.name.trim(),
          from_email: contactForm.email.trim(),
          reply_to: contactForm.email.trim(),
          message: contactForm.message.trim(),
        },
        config.publicKey,
      )

      setOtpCode(null)
      setContactStep('done')
      setContactStatus({
        type: 'success',
        message: '¡Gracias! Tu consulta fue enviada correctamente.',
      })
    } catch (error) {
      console.error('No se pudo enviar la consulta de contacto:', error)
      setContactStatus({
        type: 'error',
        message: 'No pudimos enviar tu consulta. Intentá nuevamente.',
      })
    } finally {
      setIsSending(false)
    }
  }

  const handleEditContact = () => {
    setContactStep('form')
    setOtp('')
    setOtpCode(null)
    setOtpExpiresAt(null)
    setOtpAttempts(0)
    setSecondsLeft(0)
    setContactStatus({ type: '', message: '' })
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" onClick={closeMenu}>
          <img className="wordmark-logo" src={ceferinoLogo} alt="" />
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
        </button>

        <nav className={`navigation${menuOpen ? ' is-open' : ''}`}>
          <a href="#servicios" onClick={closeMenu}>
            Unidades
          </a>
          <a href="#confort" onClick={closeMenu}>
            Confort
          </a>
          <a href="#servicios-a-bordo" onClick={closeMenu}>
            Servicios
          </a>
          <a href="#confianza" onClick={closeMenu}>
            Confianza
          </a>
          <a href="#viajes-a-medida" onClick={closeMenu}>
            Viajes a medida
          </a>
          <a href="#nosotros" onClick={closeMenu}>
            Sobre nosotros
          </a>
          <a className="nav-contact" href="#contacto" onClick={closeMenu}>
            Hablemos <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <img
          alt="Colectivo Ceferino estacionado junto a una arboleda"
          className="hero-image"
          src={colectivoImage}
        />
        <div className="hero-copy">
          <div aria-level="1" className="split-heading" role="heading">
            <p className="split-heading-line">
              <SplitText text="UN VERDADERO ALIADO" />
            </p>
            <p className="split-heading-line">
              <SplitText text="CUANDO SE TRATA" />
            </p>
            <p className="split-heading-line">
              <SplitText text="DE VIAJAR." />
            </p>
          </div>
          <br />
          <p className="split-heading-line-menor">
            <SplitText text="Años de experiencia y un compromiso" />
          </p>
             <p className="split-heading-line-menor">
            <SplitText text="que se renueva en cada recorrido." />
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contacto">
              Contactanos <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="services section-wrap" id="servicios">
        <div className="fleet-heading">
          <p className="eyebrow">Nuestra flota</p>
          <h2 className="fleet-title">
            <SplitText text="SERVICIO DOBLE PISO, UNIDADES PENSADAS PARA VIAJAR MEJOR." />
          </h2>
        </div>

        <div className="fleet-gallery-wrap">
          <button
            aria-label="Ver unidad anterior"
            className="fleet-gallery-arrow fleet-gallery-arrow-prev"
            onClick={() => scrollGallery(fleetGalleryRef, -1)}
            type="button"
          >
            <ArrowIcon />
          </button>
          <div className="fleet-gallery" ref={fleetGalleryRef}>
            {unitPhotos.map((photo) => (
              <figure className="fleet-photo" key={photo.image}>
                <button
                  aria-label={`Ampliar imagen: ${photo.alt}`}
                  className="fleet-photo-button"
                  onClick={(event) => {
                    photoTriggerRef.current = event.currentTarget
                    setSelectedPhoto(photo)
                  }}
                  type="button"
                >
                  <img src={photo.image} alt={photo.alt} loading="lazy" />
                </button>
              </figure>
            ))}
          </div>
          <button
            aria-label="Ver unidad siguiente"
            className="fleet-gallery-arrow fleet-gallery-arrow-next"
            onClick={() => scrollGallery(fleetGalleryRef, 1)}
            type="button"
          >
            <ArrowIcon />
          </button>
        </div>
        {selectedPhoto && (
          <div
            aria-label="Vista ampliada de la imagen"
            aria-modal="true"
            className="fleet-lightbox"
            onClick={() => setSelectedPhoto(null)}
            role="dialog"
          >
            <button
              aria-label="Cerrar imagen ampliada"
              className="fleet-lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              ref={photoViewerCloseRef}
              type="button"
            >
              ×
            </button>
            <div
              className="fleet-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedPhoto.image} alt={selectedPhoto.alt} />
            </div>
          </div>
        )}
        <p className="fleet-range-copy">
          <SplitText text="UNIDADES PARA CADA GRUPO,ELEGI LA OPCION IDEAL SEGUN LA CANTIDAD DE PASAJEROS." />
        </p>
        <div className="fleet-range">
          <img
            src={fleetRangeImage}
            alt="Minibús y ómnibus de Ceferino estacionados juntos"
            loading="lazy"
          />
        </div>
      </section>

      <section className="comfort-section" id="confort">
        <div className="comfort-layout section-wrap">
          <div className="comfort-copy section-heading">
            <div>
              <p className="eyebrow">
                <SplitText text="Pensado para tu viaje." />
              </p>
              <p className="comfort-title">
                <SplitText text="CONFORT EN CADA RECORRIDO." />
              </p>
            </div>
            <p className="comfort-description section-intro">
              <SplitText text="Cada detalle tiene un propósito. Porque el confort también forma parte del viaje." />
            </p>
          </div>
          <div className="fleet-gallery-wrap comfort-gallery-wrap">
            <button
              aria-label="Ver imagen de confort anterior"
              className="fleet-gallery-arrow fleet-gallery-arrow-prev"
              onClick={() => scrollGallery(comfortGalleryRef, -1)}
              type="button"
            >
              <ArrowIcon />
            </button>
            <div className="fleet-gallery comfort-gallery" ref={comfortGalleryRef}>
              {comfortPhotos.map((photo) => (
                <figure className="fleet-photo" key={photo.image}>
                  <button
                    aria-label={`Ampliar imagen: ${photo.alt}`}
                    className="fleet-photo-button"
                    onClick={(event) => {
                      photoTriggerRef.current = event.currentTarget
                      setSelectedPhoto(photo)
                    }}
                    type="button"
                  >
                    <img src={photo.image} alt={photo.alt} loading="lazy" />
                  </button>
                </figure>
              ))}
            </div>
            <button
              aria-label="Ver imagen de confort siguiente"
              className="fleet-gallery-arrow fleet-gallery-arrow-next"
              onClick={() => scrollGallery(comfortGalleryRef, 1)}
              type="button"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
        <div className="comfort-accessibility section-wrap">
          <h2 className="comfort-accessibility-copy" id="confidence-title">
              <SplitText text="ASIENTOS CONFORTABLES Y ESPACIOSOS, INCLUYENDO UN SECTOR ESPECIAL PARA PERSONAS CON MOVIDAD REDUCIDA." />
            </h2>
          <figure className="comfort-accessibility-image">
              <video
                aria-label="Video del sector accesible para personas con movilidad reducida"
                controls
                playsInline
                preload="metadata"
              >
                <source src={accessibilityVideo} type="video/mp4" />
                Tu navegador no admite la reproducción de video.
              </video>
          </figure>

        </div>
      </section>

      <section
        className="onboard-services section-wrap"
        id="servicios-a-bordo"
        aria-labelledby="onboard-services-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Una experiencia más completa.</p>
            <h2
              className="onboard-services-title"
              id="onboard-services-title"
            >
              <SplitText text="SERVICIOS A BORDO." />
            </h2>
          </div>
          <p className="section-intro">
            <SplitText text="Detalles que acompañan y hacen más agradable cada viaje." />
          </p>
        </div>
        <div className="fleet-gallery-wrap">
          <button
            aria-label="Ver servicio anterior"
            className="fleet-gallery-arrow fleet-gallery-arrow-prev"
            onClick={() => scrollGallery(onboardGalleryRef, -1)}
            type="button"
          >
            <ArrowIcon />
          </button>
          <div className="fleet-gallery" ref={onboardGalleryRef}>
            {onboardServices.map((service) => (
              <article
                className="fleet-photo onboard-service-card"
                key={service.title}
              >
                <button
                  aria-label={`Ampliar imagen: ${service.alt}`}
                  className="fleet-photo-button"
                  onClick={(event) => {
                    photoTriggerRef.current = event.currentTarget
                    setSelectedPhoto(service)
                  }}
                  type="button"
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                  />
                </button>
                <h3>
                  <SplitText text={service.title} />
                </h3>
              </article>
            ))}
          </div>
          <button
            aria-label="Ver servicio siguiente"
            className="fleet-gallery-arrow fleet-gallery-arrow-next"
            onClick={() => scrollGallery(onboardGalleryRef, 1)}
            type="button"
          >
            <ArrowIcon />
          </button>
        </div>
      </section>

      <section
        className="confidence-section"
        id="confianza"
        aria-labelledby="confidence-title"
      >
        <div className="confidence-inner section-wrap">
          <img
            className="confidence-image"
            src={confidenceImage}
            alt="Pasajera disfrutando de su viaje en colectivo"
            loading="lazy"
          />
          <div className="confidence-copy">
            <p className="eyebrow fuente-nova">La experiencia de viajar con Ceferino.</p>
            <h2 className="confidence-title" id="confidence-title">
              <SplitText text="LA CONFIANZA DE QUIENES NOS ELIGEN. LA CONFIANZA QUE CONSTRUIMOS VIAJE A VIAJE." />
            </h2>
          </div>
        </div>
      </section>

      <section
        className="tailored-travel"
        id="viajes-a-medida"
        aria-labelledby="tailored-travel-title"
      >
        <div className="tailored-travel-inner">
          <h2 className="tailored-travel-brands" id="tailored-travel-title">
            <img
              className="tailored-travel-ceferino"
              src={ceferinoTravelLogo}
              alt="Transportes Ceferino"
            />
            <img
              className="tailored-travel-santinia"
              src={santiniaLogo}
              alt="Santinia"
            />
          </h2>
          <p className="tailored-travel-eyebrow">Viajes grupales</p>
          <p className="tailored-travel-title">
            CEFERINO PONE EL MICRO.
            <br />
            SANTINIA ARMA EL VIAJE.
          </p>
          <p className="tailored-travel-intro">
            Para grupos, contingentes, delegaciones y empresas: sumamos la
            gestión integral del viaje y el alojamiento a tu traslado. Un solo
            equipo, un solo programa y todo coordinado desde la salida hasta la
            vuelta.
          </p>

          <div className="tailored-travel-services">
            <article className="tailored-travel-card">
              <span className="tailored-travel-number">01</span>
              <h4>Programa a medida para tu grupo</h4>
              <p>
                Diseñamos el itinerario según el perfil del grupo: fechas,
                paradas, excursiones y tiempos de viaje coordinados con el
                traslado.
              </p>
            </article>
            <article className="tailored-travel-card">
              <span className="tailored-travel-number">02</span>
              <h4>Alojamiento grupal confirmado</h4>
              <p>
                Cotizamos y reservamos hoteles, cabañas o apart con tarifa
                grupal y armamos la distribución de habitaciones. El grupo sale
                con todo confirmado.
              </p>
            </article>
            <article className="tailored-travel-card">
              <span className="tailored-travel-number">03</span>
              <h4>Coordinación de punta a punta</h4>
              <p>
                Un solo contacto para el organizador del grupo: reservas,
                vouchers, horarios y cualquier imprevisto, resueltos antes,
                durante y después del viaje.
              </p>
            </article>
          </div>

          <p className="tailored-travel-promise">
            Organizar un viaje grupal puede ser un dolor de cabeza.
            <strong>
              O puede ser solo decir "vamos" y que el resto lo hagamos nosotros.
            </strong>
          </p>
          <div className="tailored-travel-actions">
            <div className="tailored-travel-action-group">
              <p className="tailored-travel-action-label">
                Cotizá el viaje de tu grupo
              </p>
              <a
                aria-label="Cotizar el viaje por WhatsApp"
                className="contact-social-link"
                href="https://wa.me/5492804300845?text=Hola%2C%20quiero%20cotizar%20un%20viaje%20grupal"
                rel="noreferrer"
                target="_blank"
              >
                <WhatsAppIcon />
              </a>
            </div>
            <div className="tailored-travel-action-group">
              <span className="tailored-travel-action-label">
                Conocé Santinia
              </span>
              <a
                aria-label="Instagram"
                className="contact-social-link"
                href="https://www.instagram.com/santinia.travel/"
                rel="noreferrer"
                target="_blank"
              >
                <InstagramIcon />
              </a>
              <a
                aria-label="Facebook"
                className="contact-social-link"
                href="https://www.facebook.com/santinia.travel/"
                rel="noreferrer"
                target="_blank"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
          <p className="tailored-travel-legal">
            Santinia · Agencia de viajes y turismo.
          </p>
        </div>
      </section>

      <section className="about section-wrap" id="nosotros">
        <div className="about-marker">
          <img className="about-logo" src={ceferinoLogo} alt="Logo de Ceferino" />
          <span>Desde 1989<br />Trelew, Chubut</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">Nuestra historia</p>
          <h2><SplitText text="Nosotros" /></h2>
          <p className="nosotros-description">
            <SplitText text ="Desde 1989, en Ceferino construimos mucho más que una empresa de transporte: construimos una historia de esfuerzo, compromiso y pasión por conectar personas y comunidades." />
          </p>
          <p className="nosotros-description">
            <SplitText text="Nacimos en Trelew con un sueño y, a lo largo de más de 35 años, crecimos acompañando el desarrollo de nuestra región, recorriendo nuevos caminos y asumiendo cada desafío con la misma responsabilidad de nuestros comienzos." />
          </p>
          <p className="nosotros-description">
            <SplitText text="Hoy contamos con una flota moderna de más de 20 unidades, tecnología de vanguardia y servicios adaptados a las necesidades de nuestros pasajeros. Pero, por encima de todo, seguimos manteniendo aquello que nos identifica desde el primer día: el trabajo en equipo, la cercanía y el compromiso con nuestra gente." />
          </p>
          <p className="about-signature">
            <strong>Ceferino, más de 35 años creciendo juntos y compartiendo el camino.</strong>
          </p>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-inner section-wrap">
          <p className="eyebrow">Estamos para ayudarte</p>
          <h3 className="texto-planifica"><SplitText text="Planifica tu proximo viaje con nosotros." /></h3>
          <p>
            <SplitText text="Escribinos para organizar tu próximo recorrido." />
          </p>
              <div className="contact-socials" aria-label="Redes sociales">
                <a
                  aria-label="WhatsApp"
                  className="contact-social-link"
                  href="https://wa.me/5492804403773?text=Hola%2C%20quiero%20hacer%20una%20consulta%20sobre%20Ceferino"
                  rel="noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon />
                </a>
                <a
                  aria-label="Facebook"
                  className="contact-social-link"
                  href="https://www.facebook.com/share/1AC61zjyTh/"
                  rel="noreferrer"
                  target="_blank"
                >
                  <FacebookIcon />
                </a>
                <a
                  aria-label="Instagram"
                  className="contact-social-link"
                  href="https://www.instagram.com/transportesceferino?gwpx=eHFpNzQ2eHc1eTIy"
                  rel="noreferrer"
                  target="_blank"
                >
                  <InstagramIcon />
                </a>
              </div>
          {contactStep === 'form' && (
            <form className="contact-form" onSubmit={handleRequestOtp} noValidate>
              <div className="contact-fields">
                <label className="contact-field">
                  <span>Nombre</span>
                  <input
                    placeholder="tu nombre"
                    autoComplete="name"
                    maxLength={100}
                    name="name"
                    onChange={handleContactFieldChange}
                    required
                    value={contactForm.name}
                  />
                </label>
                <label className="contact-field">
                  <span>Email</span>
                  <input
                    placeholder="tu email"
                    autoComplete="email"
                    maxLength={254}
                    name="email"
                    onChange={handleContactFieldChange}
                    required
                    type="email"
                    value={contactForm.email}
                  />
                </label>
                <label className="contact-field contact-field-full">
                  <span>Mensaje</span>
                  <textarea
                    placeholder="Escribí tu consulta"
                    maxLength={2000}
                    name="message"
                    onChange={handleContactFieldChange}
                    required
                    rows={4}
                    value={contactForm.message}
                  />
                </label>
              </div>
              <button
                className="button button-light contact-button"
                disabled={isSending}
                type="submit"
              >
                {isSending ? 'Enviando código…' : 'Obtener código de verificación'}
              </button>
            </form>
          )}
          {contactStep === 'otp' && (
            <form className="contact-form" onSubmit={handleVerifyOtp} noValidate>
              <p className="contact-step-copy">
                Ingresá el código que enviamos a {contactForm.email.trim()}.
              </p>
              <label className="contact-field">
                <span>Código de 6 dígitos</span>
                <input
                  autoComplete="one-time-code"
                  autoFocus
                  inputMode="numeric"
                  maxLength={6}
                  name="otp"
                  onChange={(event) => {
                    setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))
                    setContactStatus({ type: '', message: '' })
                  }}
                  pattern="\d{6}"
                  required
                  value={otp}
                />
              </label>
              <p className="contact-otp-timer" aria-live="polite">
                {secondsLeft > 0
                  ? `El código vence en ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}.`
                  : 'El código venció.'}
                {' '}Intentos: {Math.max(0, MAX_OTP_ATTEMPTS - otpAttempts)} de {MAX_OTP_ATTEMPTS}.
              </p>
              <div className="contact-form-actions">
                <button
                  className="button button-light contact-button"
                  disabled={isSending || secondsLeft === 0 || otpAttempts >= MAX_OTP_ATTEMPTS}
                  type="submit"
                >
                  {isSending ? 'Enviando consulta…' : 'Verificar y enviar consulta'}
                </button>
                <button
                  className="contact-back-button"
                  disabled={isSending}
                  onClick={handleEditContact}
                  type="button"
                >
                  Volver al formulario
                </button>
              </div>
            </form>
          )}
          {contactStep === 'done' && (
            <div className="contact-form contact-complete">
              <p>Recibimos tu consulta. Nos pondremos en contacto con vos.</p>
            </div>
          )}
          {contactStatus.message && (
            <p
              className={`contact-status contact-status-${contactStatus.type}`}
              role={contactStatus.type === 'error' ? 'alert' : 'status'}
            >
              {contactStatus.message}
            </p>
          )}
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#inicio">
          <img className="wordmark-logo" src={ceferinoLogo} alt="" />
        </a>
        <p>Viaja con nosotros.</p>
        <span>© {currentYear} Transportes Ceferino</span>
      </footer>
    </main>
  )
}

export default App
