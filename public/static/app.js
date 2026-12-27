// Tervallion — minimal client script. Progressive enhancement only.
(function () {
  'use strict'

  // Mobile navigation toggle
  var toggle = document.querySelector('[data-nav-toggle]')
  var nav = document.getElementById('primary-nav')
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open')
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    })
  }

  // Contact form: client-side validation messages before the server check
  var form = document.querySelector('form.form[action="/contact"]')
  if (form) {
    form.addEventListener('submit', function (e) {
      var email = form.querySelector('#email')
      var message = form.querySelector('#message')
      var consent = form.querySelector('#consent')
      var problems = []
      if (email && !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email.value.trim())) problems.push(['email', 'Enter a valid email address.'])
      if (message && message.value.trim().length < 10) problems.push(['message', 'Message must be at least 10 characters.'])
      if (consent && !consent.checked) problems.push(['consent', 'Please confirm the consent checkbox.'])

      // clear old errors
      form.querySelectorAll('.field-error').forEach(function (n) { n.remove() })
      if (problems.length) {
        e.preventDefault()
        problems.forEach(function (p) {
          var field = form.querySelector('#' + p[0])
          if (!field) return
          var el = document.createElement('span')
          el.className = 'field-error'
          el.textContent = p[1]
          var row = field.closest('.form-row') || field.closest('.checkbox-row')
          if (row) row.appendChild(el)
        })
        var first = form.querySelector('#' + problems[0][0])
        if (first) first.focus()
      }
    })
  }

  // Confirm destructive admin actions
  document.querySelectorAll('form[action$="/delete"]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      if (!window.confirm('Delete this record? This cannot be undone.')) e.preventDefault()
    })
  })
})()
