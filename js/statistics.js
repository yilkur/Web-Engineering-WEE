/*
  Author: Yilmaz Kurnazcan
  Last modified: 23.11.2026
*/

import { fetchJson } from './api.js'

export const loadStatistics = async () => {
  const accordionEl = document.getElementById('statistics')
  const templateEl = document.getElementById('country-template')

  const formatValue = value => value?.toFixed(1) ?? '-'

  const countries = await fetchJson('statistics.json')

  countries.forEach(country => {
    const item = templateEl.content.cloneNode(true)
    const collapseId = `collapse-${country.code}`

    const button = item.querySelector('.accordion-button')
    button.dataset.bsTarget = `#${collapseId}`
    button.setAttribute('aria-controls', collapseId)

    item.querySelector('.accordion-collapse').id = collapseId
    item.querySelector('.avatar').textContent = country.code
    item.querySelector('.country-name').textContent = country.name

    const rankEl = item.querySelector('.country-rank')
    if (country.rank !== null) {
      rankEl.textContent = `Rank ${country.rank}`
      rankEl.classList.add('text-bg-primary')
    } else {
      rankEl.textContent = 'n/a'
      rankEl.classList.add('text-bg-secondary')
    }

    item.querySelector('[data-field="total"]').textContent = formatValue(
      country.averageValues.total,
    )
    item.querySelector('[data-field="male"]').textContent = formatValue(
      country.averageValues.male,
    )
    item.querySelector('[data-field="female"]').textContent = formatValue(
      country.averageValues.female,
    )

    accordionEl.append(item)
  })
}
