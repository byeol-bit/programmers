let http = require('http')
let url = require('url')

start = function start(route, handle) {
  function onRequest(req, res) {
    let pathname = url.parse(req.url).pathname
    let queryData = url.parse(req.url, true).query
    route(pathname, handle, res, queryData.productId)
  }

  http.createServer(onRequest).listen(1234)
}

exports.start = start