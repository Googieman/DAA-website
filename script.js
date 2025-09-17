// Simple JavaScript for enhanced interactions
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for buttons
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      if (this.textContent.includes("Learn More")) {
        e.preventDefault()
        document.querySelector(".about-section").scrollIntoView({
          behavior: "smooth",
        })
      }
      if (this.textContent.includes("Explore Stories")) {
        e.preventDefault()
        document.querySelector(".alumni-showcase").scrollIntoView({
          behavior: "smooth",
        })
      }
    })
  })

  // Form submission
  const form = document.querySelector("form")
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      alert("Thank you for your message! We'll get back to you soon.")
      form.reset()
    })
  }

  // Add scroll effect to hero content
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const heroContent = document.querySelector(".hero-content")
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
      heroContent.style.opacity = 1 - scrolled / window.innerHeight
    }
  })

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.8s ease-out forwards"
      }
    })
  }, observerOptions)

  // Observe all cards and sections
  const animatedElements = document.querySelectorAll(".about-card, .alumni-card, .contact-content")
  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    observer.observe(el)
  })
})

// Remove intro overlay after animation ends
document.addEventListener("DOMContentLoaded", () => {
  const intro = document.querySelector(".intro-overlay")
  if (intro) {
    setTimeout(() => {
      intro.style.display = "none"
    }, 6000) // matches animation + delay
  }
})
