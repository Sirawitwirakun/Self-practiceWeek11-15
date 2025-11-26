//try catch
try {
    const quotes = await loadQuotes()
  } catch (error) {
    alert(error)
  }

//fetch api
async function getItems(url) {
    try {
      const res = await fetch(url)  // ดึงข้อมูลจาก url
      const data = await res.json()  // แปลง JSON เป็น JavaScript object
      return data
    } catch (error) {
      throw new Error(error)
    }
  }

//dom manipulation
const divEle = document.createElement("div")
const pQuote = document.createElement("p");
divEle.className = "quote-card"
divEle.dataset.id = quote.id
pQuote.textContent = "Hello";
divEle.appendChild(pQuote)