/*
  Author: Yilmaz Kurnazcan
  Last modified: 01.12.2026
*/

page.base('/vibe')

const setMeta = (title, description, canonical) => {
  document.title = title

  document
    .querySelector("meta[name='description']")
    .setAttribute('content', description)
  document
    .querySelector("link[rel='canonical']")
    .setAttribute('href', canonical)
  document
    .querySelector("meta[property='og:title']")
    .setAttribute('content', title)
  document
    .querySelector("meta[property='og:description']")
    .setAttribute('content', description)
}

const setJSONLD = (type, data) => {
  const script = document.querySelector("script[type='application/ld+json']")
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  })
}

const loadView = async url => {
  const res = await fetch(url)
  const html = await res.text()
  document.getElementById('app').innerHTML = html
}

// runs before every route: marks the current link in the navigation and
// closes the mobile menu (without a page reload Bootstrap doesn't do that)
page('*', (context, next) => {
  document.querySelectorAll('#main-nav .nav-link').forEach(link => {
    const isActive = link.getAttribute('href') === context.pathname

    link.classList.toggle('active', isActive)

    if (isActive) {
      link.setAttribute('aria-current', 'page')
    } else {
      link.removeAttribute('aria-current')
    }
  })

  const mainNavEl = document.getElementById('main-nav')
  if (mainNavEl.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(mainNavEl, { toggle: false }).hide()
  }

  next()
})

page('/', function () {
  loadView('/vibe/views/home.html')
  setMeta(
    'VIBE - Vitality, Intake, Body, Exercise',
    'VIBE (Vitality, Intake, Body, Exercise): calculate your Body Mass Index (BMI), learn what the BMI categories mean and explore BMI statistics.',
    'http://localhost/vibe/',
  )
  setJSONLD('WebPage', {
    name: 'Home',
    url: 'http://localhost/vibe/',
  })
})

page('/calculate', async () => {
  await loadView('/vibe/views/calculate.html')
  const { loadCalculateBmi } = await import('/vibe/js/calculate-bmi.js')
  loadCalculateBmi()
  setMeta(
    'Calculate BMI – VIBE',
    'Calculate your Body Mass Index (BMI) quickly and easily from your weight in kg and your height in cm.',
    'http://localhost/vibe/calculate',
  )
  setJSONLD('WebPage', {
    name: 'Calculate',
    url: 'http://localhost/vibe/calculate',
  })
})

page('/categories', async () => {
  await loadView('/vibe/views/categories.html')
  const { loadCategories } = await import('/vibe/js/categories.js')
  loadCategories()
  setMeta(
    'BMI Categories – VIBE',
    'Classification of BMI values for adults: from underweight and normal weight to overweight and obesity.',
    'http://localhost/vibe/categories',
  )
  setJSONLD('WebPage', {
    name: 'Categories',
    url: 'http://localhost/vibe/categories',
  })
})

page('/statistics', async () => {
  await loadView('/vibe/views/statistics.html')
  const { loadStatistics } = await import('/vibe/js/statistics.js')
  loadStatistics()
  setMeta(
    'BMI Statistics – VIBE',
    'Average BMI values per country at a glance. Open a country to see the detailed statistics.',
    'http://localhost/vibe/statistics',
  )
  setJSONLD('WebPage', {
    name: 'Statistics',
    url: 'http://localhost/vibe/statistics',
  })
})

page('/measurements', async () => {
  await loadView('/vibe/views/measurements.html')
  const { loadMeasurements } = await import('/vibe/js/measurements.js')
  loadMeasurements()
  setMeta(
    'Measurements – VIBE',
    'All saved measurements with date, user, height, weight and the resulting BMI.',
    'http://localhost/vibe/measurements',
  )
  setJSONLD('WebPage', {
    name: 'Measurements',
    url: 'http://localhost/vibe/measurements',
  })
})

// index.html opened directly -> home route
page('/index.html', () => page.redirect('/'))

// fallback for unknown paths, must stay the last route
page('*', async context => {
  await loadView('/vibe/views/not-found.html')
  setMeta(
    'Page not found – VIBE',
    'The requested page does not exist.',
    `http://localhost${context.pathname}`,
  )
  setJSONLD('WebPage', {
    name: 'Page not found',
    url: `http://localhost${context.pathname}`,
  })
})

page()
