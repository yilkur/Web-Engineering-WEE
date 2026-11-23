/*
  Author: Yilmaz Kurnazcan
  Last modified: 16.11.2026

  Access to the (currently simulated) RESTful web service.
  The JSON files in data/ stand in for the real API.
*/

const API_BASE_URL = '/vibe/data/'

export const fetchJson = async resource => {
  const response = await fetch(`${API_BASE_URL}${resource}`)

  return response.json()
}
