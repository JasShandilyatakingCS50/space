// Navbar scroll effect
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Animate numbers in stats section
const animateNumbers = () => {
  const statNumbers = document.querySelectorAll(".stat-number")

  statNumbers.forEach((stat) => {
    const target = Number.parseFloat(stat.getAttribute("data-target"))
    const duration = 2000 // 2 seconds
    const increment = target / (duration / 16) // 60fps
    let current = 0

    const updateNumber = () => {
      current += increment
      if (current < target) {
        stat.textContent = current.toFixed(1)
        requestAnimationFrame(updateNumber)
      } else {
        stat.textContent = target.toFixed(1)
      }
    }

    updateNumber()
  })
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("aos-animate")

      // Trigger number animation when stats section is visible
      if (entry.target.classList.contains("stats-section")) {
        animateNumbers()
      }
    }
  })
}, observerOptions)

// Observe all elements with data-aos attribute
document.querySelectorAll("[data-aos]").forEach((el) => {
  observer.observe(el)
})

// Observe stats section
const statsSection = document.querySelector(".stats-section")
if (statsSection) {
  observer.observe(statsSection)
}

// CTA Button interaction
const ctaButton = document.querySelector(".cta-button")
if (ctaButton) {
  ctaButton.addEventListener("click", () => {
    document.querySelector("#about").scrollIntoView({
      behavior: "smooth",
    })
  })
}

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroContent = document.querySelector(".hero-content")
  const stars = document.querySelector(".stars")

  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
    heroContent.style.opacity = 1 - scrolled / 700
  }
})

// Add hover effect to gallery items
const galleryItems = document.querySelectorAll(".gallery-item")
galleryItems.forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.zIndex = "10"
  })

  item.addEventListener("mouseleave", function () {
    this.style.zIndex = "1"
  })
})

// Add ripple effect to CTA button
ctaButton?.addEventListener("click", function (e) {
  const ripple = document.createElement("span")
  const rect = this.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = e.clientX - rect.left - size / 2
  const y = e.clientY - rect.top - size / 2

  ripple.style.width = ripple.style.height = size + "px"
  ripple.style.left = x + "px"
  ripple.style.top = y + "px"
  ripple.classList.add("ripple")

  this.appendChild(ripple)

  setTimeout(() => ripple.remove(), 600)
})

// Console message
console.log("%c🔴 Mars Explorer ", "color: #cd5c5c; font-size: 20px; font-weight: bold;")
console.log("%cJourney to the Red Planet", "color: #00b7ff; font-size: 14px;")
