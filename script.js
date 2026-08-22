

// const os =require('os')


// console.log(os.platform());
// console.log(os.cpus());

// const http=require('http');


// const server= http.createServer((req, res)=>{
// console.log(res.url);
// })


//     const PORT=3000;
//     server.listen(PORT,()=>{
//         console.log(`server is running on port ${PORT}`);
//     })




//----------------------------------------------------------------------------------





// const http=require('http');



// // const server= http.createServer((req,res)=>{
// // console.log();

// // })






// const server=http.createServer((req,res)=>{
// // console.log(req.headers)
//     res.setHeaders('Content-type', 'text/HTML')
//     res.write('<html lang="en">')
// })

// const PORT=8000;
// server.listen(PORT,()=>{
//     console.log(`server is runnig on port ${PORT}`);
// });


// const http=require('http');
// const srever=http.createServer((req, res)=>{

// })

// server.listen()



//------------------------------------------------




// const http=require('http');

// const server= http.createServer((req,res)=>{
//     console.log(req.headers);
//     res.setHeader('Content','Type');
//     res.write('<html lang="en">')
//     res.write('<head><title>Document</title></head>')

//     res.write('<body><h1>Hello Class</h1></body>')
//     res.write('</html>')
//     res.end();
// })


//   const PORT=8000;
// server.listen(PORT,()=>{
//      console.log(`server is running on port${PORT}`);

// })






// const http = require('http');

// const server = http.createServer((req, res) => {
  
//     res.setHeader('Content-Type', 'text/html');

//     if (req.url === '/' || req.url === '/home') {
//         res.write('<html lang="en">');
//         res.write('<head><title>Home Page</title></head>');
//         res.write('<body>');
//         res.write('<h1>Welcome to the Home Page!</h1>');
//         res.write('<p>This is the main page of our Node.js server.</p>');
//         res.write('<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>');
//         res.write('</body>');
//         res.write('</html>');
//         res.end();
//     } 
    
//     else if (req.url === '/about') {
//         res.write('<html lang="en">');
//         res.write('<head><title>About Us</title></head>');
//         res.write('<body>');
//         res.write('<h1>About Our Class</h1>');
//         res.write('<p>We are learning how to build backend web servers using native Node.js routing.</p>');
//         res.write('<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>');
//         res.write('</body>');
//         res.write('</html>');
//         res.end();
//     } 
    
  
//     else if (req.url === '/contact') {
//         res.write('<html lang="en">');
//         res.write('<head><title>Contact Us</title></head>');
//         res.write('<body>');
//         res.write('<h1>Contact Page</h1>');
//         res.write('<p>Email us at: student@example.com</p>');
//         res.write('<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>');
//         res.write('</body>');
//         res.write('</html>');
//         res.end();
//     } 
    
//     else {
//         res.statusCode = 404; 
//         res.write('<html lang="en">');
//         res.write('<head><title>404 Not Found</title></head>');
//         res.write('<body>');
//         res.write('<h1 style="color: red;">Error 404: Page Not Found</h1>');
//         res.write('<p>The URL you requested does not exist on this server.</p>');
//         res.write('<nav><a href="/">Back to Home</a></nav>');
//         res.write('</body>');
//         res.write('</html>');
//         res.end();
//     }
// });

// const PORT = 8000;
// server.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });






//--------------------------------------------------------------------









// const http = require('http');

// const server = http.createServer((req, res) => {
//     console.log(req.headers);
    
//     res.setHeader('Content-Type', 'text/html');
//     res.write('<html lang="en">');
//     res.write('<head><title>Document</title></head>');
//     res.write('<body><h1>Hello Class</h1></body>');
//     res.write('</html>');
//     res.end();
// });

// const PORT = 8000;
// server.listen(PORT, () => {
//      console.log(`Server is running on port ${PORT}`);
// });



//--------------------------------------------------------------------------



const fs = require('fs'); 

const requestHandler = (req, res) => {
    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
        res.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Form</title>
        </head>
        <body>
            <h2>Registration Form</h2>
            <form action="/submit" method="POST">
                <label>Name</label><br>
                <input type="text" name="name"><br><br>
                
                <label>Email</label><br>
                <input type="email" name="email"><br><br>
                
                <label>Phone number</label><br>
                <input type="tel" name="phone"><br><br>
                
                <label>Gender:</label><br>
                <input type="radio" name="gender" value="male" id="male">
                <label for="male">Male</label><br>
                <input type="radio" name="gender" value="female" id="female">
                <label for="female">Female</label><br>
                <input type="radio" name="gender" value="other" id="other">
                <label for="other">Other</label><br><br>
                
                <button type="submit">Submit</button>
            </form>
        </body>
        </html>
        `);
        res.end();
    }

    if (req.url === "/submit" && req.method === "POST") {
        const body = [];
        
        req.on('data', chunks => {
            console.log(chunks);
            body.push(chunks);
        });

        req.on('end', () => {
            const bufData = Buffer.concat(body).toString();
            const urlData = new URLSearchParams(bufData);
            const parmaData = Object.fromEntries(urlData);
            console.log(parmaData);
            fs.writeFileSync('user.txt', JSON.stringify(parmaData));
        });

        res.write(`<h2>Form submitted successfully</h2>`);
        return res.end();
    }

    res.statusCode = 404;
    res.end('<h2>404 Page Not Found</h2>');
};

module.exports = requestHandler;



























  