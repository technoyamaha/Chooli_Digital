import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ServiceCard from './ServiceCard'

gsap.registerPlugin(ScrollTrigger)

const ServicesCircle = ({ services }) => {
  const sectionRef = useRef(null)
  const initAttemptedRef = useRef(false)

  useEffect(() => {
    if (initAttemptedRef.current) return
    initAttemptedRef.current = true

    const timer = setTimeout(() => {
      // Skip GSAP animation on mobile
      if (window.innerWidth < 768) return
      requestAnimationFrame(() => initCircleSlider())
    }, 300)

    return () => {
      clearTimeout(timer)
      if (window.circleTriggers) {
        window.circleTriggers.forEach(t => t.kill())
        window.circleTriggers = []
      }
    }
  }, [])

  useEffect(() => {
    if (services?.length) {
      setTimeout(() => initCircleSlider(), 100)
    }
  }, [services])

  const initCircleSlider = () => {
    try {
      const animatedCircleEl = document.getElementById('animatedCircle')
      const stepsData = document.querySelectorAll('.service-card-box')
      const stepsContainer = document.getElementById('circleStepsContainer')

      if (!animatedCircleEl || !stepsContainer || !stepsData.length) return

      if (window.circleTriggers?.length) {
        window.circleTriggers.forEach(t => t.kill())
      }
      window.circleTriggers = []

      stepsContainer.innerHTML = ''

      const circle = animatedCircleEl
      const totalSteps = stepsData.length

      const circleSize = window.innerWidth < 1680 ? 620 : 717
      const radius = window.innerWidth < 1680 ? 310 : 355
      const center = window.innerWidth < 1680 ? 310 : 358.5

      circle.style.width = `${circleSize}px`
      circle.style.height = `${circleSize}px`

      const updateCircle = (index) => {
        const data = stepsData[index]
        if (!data) return

        gsap.to(circle, {
          rotate: index * -(360 / totalSteps),
          duration: 0.5,
          ease: 'power2.out',
        })

        const circleIconEl = document.getElementById('circleIcon')
        const iconEl = data.querySelector('.service-icon')
        if (circleIconEl && iconEl) {
          circleIconEl.innerHTML = iconEl.innerHTML
          const svg = circleIconEl.querySelector('svg')
          if (svg) {
            gsap.fromTo(svg,
              { scale: 0.5, opacity: 0, rotate: -20 },
              { scale: 1, opacity: 1, rotate: 0, duration: 0.5, ease: 'back.out(1.7)', transformOrigin: 'center center' }
            )
          }
        }

        const circleTextEl = document.getElementById('circleText')
        if (circleTextEl) {
          circleTextEl.innerHTML = data.dataset.title || ''
        }

        const stepEls = document.querySelectorAll('.step')
        stepEls.forEach((el, idx) => {
          const isActive = idx === index
          const isNear = idx === index - 1 || idx === index + 1
          el.style.opacity = isActive || isNear ? 1 : 0
          el.style.visibility = isActive || isNear ? 'visible' : 'hidden'
          el.classList.toggle('active', isActive)
          if (isActive) {
            stepEls.forEach(el2 => {
              el2.style.rotate = index * (360 / totalSteps) + 'deg'
            })
          }
        })

        stepsData.forEach((card, idx) => {
          card.classList.toggle('active', idx === index)
        })
      }

      stepsData.forEach((step, i) => {
        const angle = (360 / totalSteps) * i
        const rad = (angle * Math.PI) / 180
        const x = center + radius * Math.cos(rad) - 25
        const y = center + radius * Math.sin(rad) - 25

        const stepDiv = document.createElement('div')
        stepDiv.className = 'step'
        stepDiv.style.left = `${x}px`
        stepDiv.style.top = `${y}px`
        stepDiv.textContent = String(i + 1).padStart(2, '0')
        stepsContainer.appendChild(stepDiv)
      })

      const pinTrigger = ScrollTrigger.create({
        trigger: '.circle-sticky-content',
        start: 'top top',
        endTrigger: '.circle-content-over',
        end: 'bottom-=1150',
        pin: true,
        pinSpacing: false,
      })
      window.circleTriggers.push(pinTrigger)

      stepsData.forEach((card, index) => {
        const t = ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => updateCircle(index),
          onEnterBack: () => updateCircle(index),
        })
        window.circleTriggers.push(t)
      })

      updateCircle(0)
    } catch (err) {
      console.error('Circle slider error:', err)
    }
  }

  if (!services || services.length === 0) return null

  return (
    <section className="content-inner-1 circle-content-over define_float" ref={sectionRef}>
      <div className="container">
        <div class="sub-h2"><h2>Digital Marketing Services Built Around Growth</h2></div>
        <div className="grid" style={{ alignItems: 'flex-start' }}>
          <div className="circle-sticky-content g-col-6 g-col-lg-6">
            <div className="service-info-area">
              <div className="service-info-detail">
                <div className="circle animated-circle-bx" id="animatedCircle">
                  <div className="bg-bodybg animated-circle-inner">
                    <div className="circle-content">
                      <div className="steps" id="circleStepsContainer"></div>
                    </div>
                  </div>
                </div>
                <div className="absolute rounded-full circle-bx">
                  <div className="">
                    <div className="circle-content-bx" id="circleContent">
                      <div className="service-icon" id="circleIcon">
                        {services[0]?.icon && (
                          <div dangerouslySetInnerHTML={{ __html: services[0].icon }} />
                        )}
                      </div>
                      <h2 id="circleText" className="circle-title" dangerouslySetInnerHTML={{ __html: services[0]?.title || '' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="g-col-12 g-col-xl-6 g-col-lg-12">
            <div className="counter-reset">
              {services.map((service, index) => {
                const plainTitle = service.title.replace(/<[^>]*>/g, '')
                return (
                  <div
                    key={service.id}
                    className="icon-bx-wraper style-6 counter-increment service-card-box"
                    data-step={index + 1}
                    data-title={plainTitle}
                  >
                    <ServiceCard service={service} isActive={index === 0} stepNumber={index + 1} />
                  </div>
                )
              })}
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
