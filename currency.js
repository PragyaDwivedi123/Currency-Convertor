import axios from 'axios'
import readline from 'readline'

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

const API_URL = 'https://open.er-api.com/v6/latest/'

// Function to fetch exchange rates
async function currencyConvertor(from, to, amount) {
  try {
    const response = await axios.get(`${API_URL}/${from}`)
    const rates = response.data.rates
    if (!rates[to.toUpperCase()]) {
      console.error(`Currency code ${to} not found.`)
    }
    const converted = amount * rates[to.toUpperCase()]
    console.log(
      `${amount} ${from.toUpperCase()} = ${converted.toFixed(
        2,
      )} ${to.toUpperCase()}`,
    )
  } catch (error) {
    console.error('Error fetching exchange rates:', error)
  }
}
rl.question('Enter the target currency(e.g., USD): ', (from) => {
  rl.question('Enter Base currency(e.g., INR): ', (to) => {
    rl.question('Enter the amount to be converted: ', (amount) => {
      currencyConvertor(from, to, parseFloat(amount))
    })
  })
})
