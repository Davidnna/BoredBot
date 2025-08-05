const main = document.querySelector("main")
let buttonClicked = false

document.getElementById("get-activity").addEventListener("click", function() {
  fetch("https://apis.scrimba.com/bored/api/activity")
    .then(response => response.json())
    .then(data => {
      document.getElementById("activity").textContent = data.activity
      main.classList.toggle("clicked")
      if (!buttonClicked) {
        main.classList.add("clicked-again")
        main.style.fontFamily = `"Manufacturing Consent", system-ui`
      }
      buttonClicked = true
      main.classList.toggle("clicked-again")
      document.getElementById("title").textContent = "🦾 HappyBot🦿"
      document.querySelector("p").textContent = "🎉"
    })
})