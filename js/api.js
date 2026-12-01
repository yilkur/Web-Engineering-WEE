/*
  Author: Yilmaz Kurnazcan
  Last modified: 01.12.2026

  Access to the RESTful web service (JAX-RS on GlassFish).
*/

const API_BASE_URL = 'http://localhost:8080/vibe-1.0.0/rest/'

export const fetchJson = async resource => {
  const response = await fetch(`${API_BASE_URL}${resource}`)

  if (!response.ok) {
    throw new Error(
      `GET ${resource} failed: ${response.status} ${response.statusText}`,
    )
  }

  return response.json()
}

export const postJson = async (resource, data) => {
  const response = await fetch(`${API_BASE_URL}${resource}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(
      `POST ${resource} failed: ${response.status} ${response.statusText}`,
    )
  }

  return response
}
