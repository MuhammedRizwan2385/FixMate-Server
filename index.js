// importing json-server
const jsonServer=require('json-server')
// creating the json-server and storing in a variable
const fmServer=jsonServer.create()
// creating a router
const router=jsonServer.router('db.json')
// creating a middleware
const middleware=jsonServer.defaults()
// setting up the port
const PORT=3000

fmServer.use(middleware)
fmServer.use(router)
fmServer.listen(PORT,()=>{
    console.log(`fmServer started running at the port ${PORT} and waiting for the client request`);
})


