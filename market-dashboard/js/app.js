
async function loadCrypto(){

if(!document.getElementById("crypto")) return

const res = await fetch(
"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1"
)

const data = await res.json()

let html=""

data.forEach((coin,index)=>{

let change = coin.price_change_percentage_24h

html+=`

<tr>
<td>${index+1}</td>

<td class="coin">
<img src="${coin.image}">
${coin.name}
</td>

<td>$${coin.current_price}</td>

<td class="${change>0?'green':'red'}">
${change.toFixed(2)}%
</td>

<td>$${coin.market_cap.toLocaleString()}</td>

</tr>
`
})

document.getElementById("crypto").innerHTML=html
}

async function loadGold(){

if(!document.getElementById("gold")) return

let res = await fetch("https://api.metals.live/v1/spot")
let data = await res.json()

document.getElementById("gold").innerHTML =
"$ " + data[0].gold
}

async function loadForex(){

if(!document.getElementById("forex")) return

let res = await fetch("https://open.er-api.com/v6/latest/USD")
let data = await res.json()

let html=""

Object.keys(data.rates).slice(0,20).forEach(cur=>{

html+=`
<tr>
<td>${cur}</td>
<td>${data.rates[cur]}</td>
</tr>
`
})

document.getElementById("forex").innerHTML=html
}

loadCrypto()
loadGold()
loadForex()

setInterval(loadCrypto,30000)
