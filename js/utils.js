/*
  Author: Yilmaz Kurnazcan
  Last modified: 01.12.2026

  Helper functions shared by several pages.
*/

// weight in kg, height in cm
export const calculateBmi = (weight, height) => {
  const heightInMeters = height / 100

  return weight / (heightInMeters * heightInMeters)
}
