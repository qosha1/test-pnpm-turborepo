const React = require('react')

function Button({ children }) {
  return React.createElement('button', { style: { padding: '8px 16px' } }, children)
}

module.exports = { Button }
