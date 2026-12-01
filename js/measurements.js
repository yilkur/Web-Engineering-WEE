/*
  Author: Yilmaz Kurnazcan
  Last modified: 01.12.2026
*/

import { fetchJson } from './api.js'
import { calculateBmi } from './utils.js'

export const loadMeasurements = async () => {
  const tableBodyEl = document.querySelector('#measurements tbody')

  const measurements = await fetchJson('measurements')

  if (measurements.length === 0) {
    const cell = tableBodyEl.insertRow(-1).insertCell()
    cell.colSpan = 5
    cell.className = 'text-center text-body-secondary'
    cell.textContent = 'No measurements saved yet.'
    return
  }

  measurements.forEach(measurement => {
    const row = tableBodyEl.insertRow(-1)

    row.insertCell().textContent = measurement.date
    row.insertCell().textContent = measurement.user
    row.insertCell().textContent = measurement.height.toFixed(1)
    row.insertCell().textContent = measurement.weight.toFixed(1)
    row.insertCell().textContent = calculateBmi(
      measurement.weight,
      measurement.height,
    ).toFixed(1)
  })
}
