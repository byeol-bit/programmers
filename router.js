function route(pathname, handle, response, productId) {
    console.log(`pathname: ${pathname}`)

    if (typeof handle[pathname] === 'function') {
        console.log(typeof handle[pathname])
        handle[pathname](response, productId)
    } else {
        // 방법1
        response.writeHead(404, { 'Content-Type': 'text/html' })
        response.write('404 Not Found')
        response.end()

        // 방법2
        //handle[pathname]
        //console.log('not function', typeof handle[pathname])
        // 또는 404 에러 처리
    }
}

exports.route = route

