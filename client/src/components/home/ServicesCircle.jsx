import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import ServiceCard from './ServiceCard'
import styles from './ServicesCircle.module.css'

const ServicesCircle = ({ services }) => {
  const sectionRef = useRef(null)
  const scriptsLoadedRef = useRef(false)
  const initAttemptedRef = useRef(false)

  useEffect(() => {
    // Prevent double loading in React strict mode
    if (initAttemptedRef.current) {
      console.log('⏭️ Skipping duplicate initialization')
      return
    }
    initAttemptedRef.current = true

    // Load required scripts
    const loadScripts = async () => {
      if (scriptsLoadedRef.current && window.initCircleSlider) {
        // Scripts already loaded, just reinit
        console.log('� Reinitializing circle slider...')
        setTimeout(() => {
          window.initCircleSlider()
        }, 200)
        return
      }

      try {
        console.log('📦 Loading animation scripts...')
        
        // Load jQuery first (required by dz.smothscroll.init.js)
        if (!window.jQuery) {
          console.log('⏳ Loading jQuery...')
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'chooli/js/jquery-3.7.1.min.js'
            script.onload = () => {
              console.log('✅ jQuery loaded')
              resolve()
            }
            script.onerror = reject
            document.head.appendChild(script)
          })
        }

        // Load GSAP
        if (!window.gsap) {
          console.log('⏳ Loading GSAP...')
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'chooli/js/gsap.min.js'
            script.onload = () => {
              console.log('✅ GSAP loaded')
              resolve()
            }
            script.onerror = reject
            document.head.appendChild(script)
          })
        }

        // Load ScrollTrigger
        if (!window.ScrollTrigger) {
          console.log('⏳ Loading ScrollTrigger...')
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'chooli/js/ScrollTrigger.min.js'
            script.onload = () => {
              console.log('✅ ScrollTrigger loaded')
              resolve()
            }
            script.onerror = reject
            document.head.appendChild(script)
          })
        }

        // Register ScrollTrigger plugin
        if (window.gsap && window.ScrollTrigger) {
          console.log('🔌 Registering ScrollTrigger...')
          window.gsap.registerPlugin(window.ScrollTrigger)
        }

        // Load the animation init script (only if not already loaded)
        if (!window.initCircleSlider && !window.plexifyGsap) {
          console.log('⏳ Loading dz.smothscroll.init.js...')
          await new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'chooli/js/dz.smothscroll.init.js'
            script.onload = () => {
              console.log('✅ Animation script loaded')
              resolve()
            }
            script.onerror = reject
            document.head.appendChild(script)
          })
        }

        scriptsLoadedRef.current = true

        // Wait for everything to be ready
        await new Promise(resolve => setTimeout(resolve, 500))

        // Since dz.smothscroll.init.js doesn't expose functions properly in React,
        // we'll create our own initCircleSlider function
        if (!window.initCircleSlider) {
          console.log('🔧 Creating custom initCircleSlider function...')
          window.initCircleSlider = function() {
            try {
              const animatedCircleEl = document.getElementById("animatedCircle")
              const stepsData = document.querySelectorAll(".service-card-box")
              const stepsContainer = document.getElementById("circleStepsContainer")

              if (!animatedCircleEl || !stepsContainer || !stepsData.length) {
                console.warn('⚠️ Required elements not found')
                return
              }

              if (!window.gsap || !window.ScrollTrigger) {
                console.warn('⚠️ GSAP or ScrollTrigger not available')
                return
              }

              // Kill old triggers
              if (window.circleTriggers?.length) {
                window.circleTriggers.forEach((t) => t.kill())
              }
              window.circleTriggers = []

              // Reset steps container
              stepsContainer.innerHTML = ""

              const circle = animatedCircleEl
              const totalSteps = stepsData.length

              // Circle size based on screen width
              let circleSize = window.innerWidth < 1680 ? 620 : 717
              let radius = window.innerWidth < 1680 ? 310 : 355
              let center = window.innerWidth < 1680 ? 310 : 358.5

              circle.style.width = `${circleSize}px`
              circle.style.height = `${circleSize}px`

              // Update circle function
              const updateCircle = (index) => {
                const data = stepsData[index]
                if (!data) return

                // Rotate circle
                window.gsap.to(circle, {
                  rotate: index * -(360 / totalSteps),
                  duration: 0.5,
                  ease: "power2.out",
                })

                // Update icon
                const circleIconEl = document.getElementById("circleIcon")
                const iconEl = data.querySelector(".service-icon")
                if (circleIconEl && iconEl) {
                  circleIconEl.innerHTML = iconEl.innerHTML

                  const svg = circleIconEl.querySelector("svg")
                  if (svg) {
                    window.gsap.fromTo(
                      svg,
                      { scale: 0.5, opacity: 0, rotate: -20 },
                      {
                        scale: 1,
                        opacity: 1,
                        rotate: 0,
                        duration: 0.5,
                        ease: "back.out(1.7)",
                        transformOrigin: "center center",
                      }
                    )
                  }
                }

                // Update title
                const circleTextEl = document.getElementById("circleText")
                if (circleTextEl) {
                  circleTextEl.textContent = data.dataset.title || ""
                }

                // Update step visibility
                const stepEls = document.querySelectorAll(".step")
                stepEls.forEach((el, idx) => {
                  const isActive = idx === index
                  const isNear = idx === index - 1 || idx === index + 1

                  el.style.opacity = isActive || isNear ? 1 : 0
                  el.style.visibility = isActive || isNear ? "visible" : "hidden"
                  el.classList.toggle("active", isActive)

                  if (isActive) {
                    stepEls.forEach((el2) => {
                      el2.style.rotate = index * (360 / totalSteps) + "deg"
                    })
                  }
                })

                // Update card active state
                stepsData.forEach((card, idx) => {
                  card.classList.toggle("active", idx === index)
                })
              }

              // Create step indicators
              stepsData.forEach((step, i) => {
                const angle = (360 / totalSteps) * i
                const rad = (angle * Math.PI) / 180

                const x = center + radius * Math.cos(rad) - 25
                const y = center + radius * Math.sin(rad) - 25

                const stepDiv = document.createElement("div")
                stepDiv.className = "step"
                stepDiv.style.left = `${x}px`
                stepDiv.style.top = `${y}px`
                stepDiv.textContent = String(i + 1).padStart(2, "0")

                stepsContainer.appendChild(stepDiv)
              })

              // Pin the circle
              const pinTrigger = window.ScrollTrigger.create({
                trigger: ".circle-sticky-content",
                start: "top top",
                endTrigger: ".circle-content-over",
                end: "bottom-=1150",
                pin: true,
                pinSpacing: false,
              })
              window.circleTriggers.push(pinTrigger)

              // Card triggers
              stepsData.forEach((card, index) => {
                const t = window.ScrollTrigger.create({
                  trigger: card,
                  start: "top center",
                  end: "bottom center",
                  onEnter: () => updateCircle(index),
                  onEnterBack: () => updateCircle(index),
                })
                window.circleTriggers.push(t)
              })

              // Initialize first card
              updateCircle(0)
              
              console.log('✅ Circle slider initialized with', totalSteps, 'steps')
            } catch (err) {
              console.error('❌ Error in initCircleSlider:', err)
            }
          }
        }

        // Initialize the circle slider
        if (window.initCircleSlider) {
          console.log('🎯 Initializing circle slider...')
          window.initCircleSlider()
          console.log('✅ Circle slider initialized!')
        }
      } catch (error) {
        console.error('❌ Failed to load animation scripts:', error)
      }
    }

    loadScripts()

    // Cleanup on unmount
    return () => {
      if (window.circleTriggers) {
        window.circleTriggers.forEach(trigger => trigger.kill())
        window.circleTriggers = []
      }
    }
  }, [])

  // Reinitialize when services change
  useEffect(() => {
    if (scriptsLoadedRef.current && window.initCircleSlider) {
      setTimeout(() => {
        window.initCircleSlider()
      }, 100)
    }
  }, [services])

  if (!services || services.length === 0) {
    return null
  }

  return (
    <section 
      className={`content-inner-1 circle-content-over define_float ${styles.servicesCircle}`}
      ref={sectionRef}
    >
      <div className="container">
        <div className="grid" style={{ alignItems: 'flex-start' }}>
          {/* Circle Sticky Content - matches original HTML exactly */}
          <div className="circle-sticky-content g-col-6 g-col-lg-6">
            <div className="service-info-area">
              <div className="service-info-detail">
                {/* Animated Circle with exact ID from original */}
                <div className="circle animated-circle-bx" id="animatedCircle">
                  <div className="bg-bodybg animated-circle-inner">
                    <div className="circle-content">
                      {/* Steps container with exact ID */}
                      <div className="steps" id="circleStepsContainer">
                        {/* Steps will be dynamically created by initCircleSlider() */}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Circle Box with Icon */}
                <div className="absolute rounded-full circle-bx">
                  <div className="">
                    <div className="circle-content-bx" id="circleContent">
                      {/* Icon container with exact ID */}
                      <div className="service-icon" id="circleIcon">
                        {/* Icon will be dynamically updated by initCircleSlider() */}
                        {services[0]?.icon && (
                          <div dangerouslySetInnerHTML={{ __html: services[0].icon }} />
                        )}
                      </div>
                      {/* Text container with exact ID */}
                      <h2 id="circleText" className="circle-title">
                        {services[0]?.title || ''}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Cards Column */}
          <div className="g-col-12 g-col-xl-6 g-col-lg-12">
            <div className="counter-reset">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="icon-bx-wraper style-6 counter-increment service-card-box"
                  data-step={index + 1}
                  data-title={service.title}
                >
                  <div className="icon-box">
                    <div className="icon service-icon" style={{ display: 'none' }}>
                      {/* Hidden icon for initCircleSlider to read */}
                      {service.icon && (
                        <div dangerouslySetInnerHTML={{ __html: service.icon }} />
                      )}
                    </div>
                  </div>
                  <ServiceCard
                    service={service}
                    isActive={index === 0}
                    stepNumber={index + 1}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

ServicesCircle.propTypes = {
  services: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      icon: PropTypes.string,
      tags: PropTypes.arrayOf(PropTypes.string),
      slug: PropTypes.string.isRequired
    })
  ).isRequired
}

export default ServicesCircle
