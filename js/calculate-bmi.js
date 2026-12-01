/*
  Author: Yilmaz Kurnazcan
  Last modified: 01.12.2026
*/

import { postJson } from './api.js'
import { calculateBmi } from './utils.js'

export const loadCalculateBmi = () => {
  const form = document.getElementById('calculate-bmi')
  const resultEl = document.getElementById('result')
  const bmiValueEl = document.getElementById('bmi-value')
  const saveForm = document.getElementById('save-measurement')
  const saveButton = saveForm.querySelector('button')
  const saveFeedbackEl = document.getElementById('save-feedback')

  // values of the last calculation, these are saved as a measurement
  let lastValues = null

  // the web service expects the date as dd.MM.yyyy
  const formatDate = date =>
    [
      String(date.getDate()).padStart(2, '0'),
      String(date.getMonth() + 1).padStart(2, '0'),
      date.getFullYear(),
    ].join('.')

  const showFeedback = (type, text, link) => {
    saveFeedbackEl.className = `alert alert-${type} rounded-4 mt-3 mb-0`
    saveFeedbackEl.textContent = text

    if (link) {
      const linkEl = document.createElement('a')
      linkEl.href = link.href
      linkEl.className = 'alert-link'
      linkEl.textContent = link.text
      saveFeedbackEl.append(' ', linkEl)
    }

    saveFeedbackEl.hidden = false
  }

  form.addEventListener('submit', e => {
    e.preventDefault()

    // Bootstrap validation styles
    form.classList.add('was-validated')

    saveFeedbackEl.hidden = true

    if (!form.checkValidity()) {
      resultEl.hidden = true
      saveForm.hidden = true
      lastValues = null
      return
    }

    const weight = Number(document.getElementById('weight').value)
    const height = Number(document.getElementById('height').value)

    bmiValueEl.textContent = calculateBmi(weight, height).toFixed(2)
    resultEl.hidden = false

    lastValues = { weight, height }
    saveForm.hidden = false
    saveButton.disabled = false
  })

  saveForm.addEventListener('submit', async e => {
    e.preventDefault()

    saveForm.classList.add('was-validated')

    if (!saveForm.checkValidity() || !lastValues) {
      return
    }

    // prevents saving the same measurement twice
    saveButton.disabled = true

    try {
      await postJson('measurements', {
        date: formatDate(new Date()),
        user: document.getElementById('user').value,
        height: lastValues.height,
        weight: lastValues.weight,
      })

      showFeedback('success', 'Measurement saved.', {
        href: '/vibe/measurements',
        text: 'Show all measurements',
      })
    } catch (error) {
      console.error(error)
      saveButton.disabled = false
      showFeedback('danger', 'The measurement could not be saved. Please try again.')
    }
  })
}
