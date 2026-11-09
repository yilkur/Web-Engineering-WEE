/*
  Author: Yilmaz Kurnazcan
  Last modified: 09.11.2026
*/

const form = document.getElementById('calculate-bmi')
const resultEl = document.getElementById('result')
const bmiValueEl = document.getElementById('bmi-value')

// weight in kg, height in cm
function calculateBmi(weight, height) {
  const heightInMeters = height / 100

  return weight / (heightInMeters * heightInMeters)
}

form.addEventListener('submit', e => {
  e.preventDefault()

  const weight = document.getElementById('weight').value
  const height = document.getElementById('height').value

  bmiValueEl.textContent = calculateBmi(weight, height).toFixed(2)
  resultEl.hidden = false
})
