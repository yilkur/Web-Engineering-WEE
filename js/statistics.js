/*
  Author: Yilmaz Kurnazcan
  Last modified: 09.11.2026
*/

const tableEl = document.getElementById('statistics')

fetch('data/statistics.json')
  .then(response => response.json())
  .then(countries => {
    countries.forEach(country => {
      const row = tableEl.insertRow(-1)

      row.insertCell().textContent = country.name
      row.insertCell().textContent = country.code
      row.insertCell().textContent = country.rank ?? '-'
      row.insertCell().textContent =
        country.averageValues.total?.toFixed(1) ?? '-'
      row.insertCell().textContent =
        country.averageValues.male?.toFixed(1) ?? '-'
      row.insertCell().textContent =
        country.averageValues.female?.toFixed(1) ?? '-'
    })
  })
