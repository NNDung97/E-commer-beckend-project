export function sanitizeUserData(data) {
  const result = {}

  for (const key in data) {
    let value = data[key]

    if (value === 'null') value = null

    if (key === 'birthday' && (value === '--' || value === '')) {
      value = null
    }

    if (typeof value === 'string') {
      value = value.trim()
    }

    result[key] = value
  }

  return result
}

export function removeEmptyFields(data) {
  const result = {}

  for (const key in data) {
    const value = data[key]

    // Skip null / undefined / empty string
    if (value === null || value === undefined || value === '') {
      continue
    }

    result[key] = value
  }

  return result
}