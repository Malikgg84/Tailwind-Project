const menuIcon = document.querySelector(".icon")
const menuOpen = document.querySelector("header nav")
const backArrow = document.querySelector("nav span")
menuIcon.addEventListener("click", (e) => {
  e.stopPropagation()
  menuIcon.style.display = "none"
  menuOpen.style.display = "flex"
  menuOpen.addEventListener("click", (e) => {
    e.stopPropagation()
  })
  backArrow.addEventListener("click", () => {
    menuIcon.style.display = "block"
    menuOpen.style.display = "none"
  })
  document.body.addEventListener("click", () => {
    menuIcon.style.display = "block"
    menuOpen.style.display = "none"
  })
})
