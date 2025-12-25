const http = require('http');

const data = JSON.stringify({
  code: `public class HelloWorld {
   public static void main(String[] args) {
       System.out.println("Hello, World!");
   }
}`,
  input: '',
  lang: 'Java'
});

const options = {
  hostname: '127.0.0.1',
  port: 8000,
  path: '/compile',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);

  res.on('data', (chunk) => {
    console.log(`Body: ${chunk}`);
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(data);
req.end();
