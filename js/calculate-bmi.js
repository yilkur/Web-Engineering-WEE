/*
  Author: Yilmaz Kurnazcan
  Last modified: 23.11.2026
*/

export const loadCalculateBmi = () => {
  const form = document.getElementById('calculate-bmi')
  const resultEl = document.getElementById('result')
  const bmiValueEl = document.getElementById('bmi-value')

  // weight in kg, height in cm
  const calculateBmi = (weight, height) => {
    const heightInMeters = height / 100

    return weight / (heightInMeters * heightInMeters)
  }

  form.addEventListener('submit', e => {
    e.preventDefault()

    // Bootstrap validation styles
    form.classList.add('was-validated')

    if (!form.checkValidity()) {
      resultEl.hidden = true
      return
    }

    const weight = Number(document.getElementById('weight').value)
    const height = Number(document.getElementById('height').value)

    bmiValueEl.textContent = calculateBmi(weight, height).toFixed(2)
    resultEl.hidden = false
  })
}
