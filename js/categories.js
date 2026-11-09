/*
  Author: Yilmaz Kurnazcan
  Last modified: 09.11.2026
*/

const tableEl = document.getElementById('categories')

fetch('data/categories.json')
  .then(response => response.json())
  .then(entries => {
    let previousCategory = null

    entries.forEach(entry => {
      const row = tableEl.insertRow(-1)

      if (entry.category !== previousCategory) {
        const categoryCell = row.insertCell()
        categoryCell.textContent = entry.category
        categoryCell.rowSpan = entries.filter(
          e => e.category === entry.category
        ).length
        previousCategory = entry.category
      }

      row.insertCell().textContent = entry.specific ?? '-'
      row.insertCell().textContent = entry.min?.toFixed(1) ?? '-'
      row.insertCell().textContent =
        entry.max !== null ? `< ${entry.max.toFixed(1)}` : '-'
    })
  })
