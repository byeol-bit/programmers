
const fs = require('fs')
const mariadb = require('./database/connect/mariadb')

const main_view = fs.readFileSync('./main.html', 'utf-8')
const orderlist_view = fs.readFileSync('./orderlist.html', 'utf-8')

function main(res) {
  console.log('main')

  mariadb.query('select * from product', function(err, rows) {
    console.log(rows)
  })

  res.writeHead(200, { 'Content-Type': 'text/html' })
  res.write(main_view)
  res.end()
}

function redRacket(res) {
  console.log('redRacket')
  fs.readFile('./img/redRacket.png', function(err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' })
      res.write('Error reading file')
      res.end()
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' })
      res.write(data)
      res.end()
    }
  })
}

function blueRacket(res) {
  console.log('blueRacket')
  fs.readFile('./img/blueRacket.png', function(err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' })
      res.write('Error reading file')
      res.end()
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' })
      res.write(data)
      res.end()
    }
  })
}

function blackRacket(res) {
  console.log('blackRacket')
  fs.readFile('./img/blackRacket.png', function(err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' })
      res.write('Error reading file')
      res.end()
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' })
      res.write(data)
      res.end()
    }
  })
}

function order(res, productId) {
  console.log('order ' + productId)

  res.writeHead(200, { 'Content-Type': 'text/html' })
  mariadb.query("insert into orderlist values (" + productId + ", '" + new Date().toLocaleDateString() + "');", function(err, rows) {
    console.log(rows)
  })

  
  res.write('order page')
  res.end()
}

function orderlist(res) {
  console.log('orderlist')

  res.writeHead(200, { 'Content-Type': 'text/html' })
  mariadb.query('select * from orderlist', function(err, rows) {
    res.write(orderlist_view)
    rows.forEach((row) => {
      res.write('<tr>'
        + '<td>' + row.product_id + '</td>'
        + '<td>' + row.order_date + '</td>'
        + '</tr>'
        + '<br />'
      )
    })
    res.write('</table>')
    res.end()
  })
}

let handle = {}
handle['/'] = main
handle['/order'] = order
handle['/orderlist'] = orderlist

/* image directory */
handle['/img/redRacket.png'] = redRacket
handle['/img/blueRacket.png'] = blueRacket
handle['/img/blackRacket.png'] = blackRacket


exports.handle = handle