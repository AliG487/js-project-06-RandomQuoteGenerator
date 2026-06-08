import quotes from "./assets/quotes.js"
let quoteBody = document.getElementById("quote")
let quoteAuthor = document.getElementById("author")
let newQuoteBtn = document.getElementById("newQuoteBtn")
let shareBtn = document.getElementById("shareBtn")

newQuoteBtn.addEventListener("click", () => {
  let randNum = Math.floor(Math.random() * 100) + 1
  quoteBody.innerText = quotes[randNum].quote
  quoteAuthor.innerText = `— ${quotes[randNum].author}`
})

shareBtn.addEventListener("click", () => {
  const twitterUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(quoteBody.innerText)}${encodeURIComponent(quoteAuthor.innerText)}`
  window.open(twitterUrl, "_blank", "width=600,height=400")
})
