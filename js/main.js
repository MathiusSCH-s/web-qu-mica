// ============================================================
// JAVASCRIPT PARA NAVEGACIÓN Y ANIMACIONES
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  // Menu Toggle
  const menuToggle = document.getElementById("menuToggle")
  const menu = document.getElementById("menu")

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", function () {
      this.classList.toggle("is-active")
      menu.classList.toggle("open")

      // Update aria-expanded
      const isExpanded = this.getAttribute("aria-expanded") === "true"
      this.setAttribute("aria-expanded", !isExpanded)

      // Prevent body scroll when menu is open
      if (menu.classList.contains("open")) {
        document.body.style.overflow = "hidden"
      } else {
        document.body.style.overflow = ""
      }
    })

    // Close menu when clicking on a link
    const menuLinks = menu.querySelectorAll("a")
    menuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("is-active")
        menu.classList.remove("open")
        menuToggle.setAttribute("aria-expanded", "false")
        document.body.style.overflow = ""
      })
    })
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe all elements with fade-in class
  const fadeElements = document.querySelectorAll(".fade-in, .card")
  fadeElements.forEach((el) => observer.observe(el))

  // Smooth scroll for anchor links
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

  // Header scroll effect
  let lastScroll = 0
  const header = document.querySelector(".site-header")

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      header.style.backgroundColor = "rgba(0, 0, 0, 0.9)"
    } else {
      header.style.backgroundColor = "rgba(0, 0, 0, 0.6)"
    }

    lastScroll = currentScroll
  })
})
