/*
  Author: Yilmaz Kurnazcan
  Last modified: 23.11.2026
*/

import { fetchJson } from './api.js'

export const loadCategories = async () => {
  // Bootstrap color per general category
  const CATEGORY_COLORS = {
    underweight: 'info',
    normal: 'success',
    overweight: 'warning',
    obese: 'danger',
  }

  const tableBodyEl = document.querySelector('#categories tbody')

  const entries = await fetchJson('categories.json')
  let previousCategory = null

  entries.forEach(entry => {
    const row = tableBodyEl.insertRow(-1)

    if (entry.category !== previousCategory) {
      const categoryCell = row.insertCell()
      const badge = document.createElement('span')

      badge.className = `badge rounded-pill text-bg-${CATEGORY_COLORS[entry.category] ?? 'secondary'}`
      badge.textContent = entry.category
      categoryCell.append(badge)
      categoryCell.rowSpan = entries.filter(
        e => e.category === entry.category,
      ).length
      previousCategory = entry.category
    }

    row.insertCell().textContent = entry.specific ?? '-'
    row.insertCell().textContent = entry.min?.toFixed(1) ?? '-'
    row.insertCell().textContent =
      entry.max !== null ? `< ${entry.max.toFixed(1)}` : '-'
  })
}
