
// Import json-server
const jsonServer = require('json-server')

// Create server
const fmServer = jsonServer.create()

// Create router
const router = jsonServer.router('db.json')

// Create middleware
const middleware = jsonServer.defaults()

// Render port configuration
const PORT = process.env.PORT || 3000

fmServer.use(middleware)
fmServer.use(router)

// Start server
fmServer.listen(PORT, '0.0.0.0', () => {
    console.log(`FixMate server running on port ${PORT}`)
})
