// const http = require('http');
// const server = http.createServer((req,res) => {
//     console.log(req.url,req.method, req.headers);
// })


// port = 3000;

// server.listen(port, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${port}`);
// });




//----------------------------------------------------------------------






// import http from 'http'
// import express from 'express'

// const app=express();

// app.use('/',(req,res, next)=>{
//     console.log(req.url, req.header, req.metod); 
//     // res.send('<h1>Hello Class</h1>')  
//     console.log('first execution')  ;
//    next()
// })

// app.use('/profile',(req,res, next)=>{
//     console.log(req.url, req.header, req.metod);
//     res.send('<h1>Second exe</h1>')   
//      console.log('second execution')  ; 
// })


// app.use('/',(req,res, next)=>{
//     console.log(req.url, req.header, req.metod);
//    // res.send('<h1>Hello Class</h1>')   
//      console.log('3rd execution')  ; 
// })


// app.listen(3000, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
// });

//--------------------------------------------------




// import http from 'http'
// import express from 'express'
// import bodyParser from 'body-parser'
// import { use}  from 'react';

// const app=express();

// app.use(bodyParser.urlencoded());
// app.use(bodyParser.json())


// app.use('/',(req,res, next)=>{
//     console.log(req.url, req.header, req.metod); 
//     // res.send('<h1>Hello Class</h1>')  
//     console.log('first execution')  ;
//    next()
// })

// app.use('/profile',(req,res, next)=>{
//     console.log(req.url, req.header, req.metod);
//     res.send('<h1>Second exe</h1>')   
//      console.log('second execution')  ; 
// })


// app.use('/',(req,res, next)=>{
//     console.log(req.url, req.header, req.metod);
//    // res.send('<h1>Hello Class</h1>')   
//      console.log('3rd execution')  ; 
// })


// app.listen(3000, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
// });



//------------
//get

// import http from 'http'
// import express from 'express'

// const app = express();

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// const users = [
//     { id: 1, name: "Ram" },
//     { id: 2, name: "Rahul" }
// ];

// app.get('/user', (req, res) => {
//     res.json(users);
// });

// app.listen(3000, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
// });


//--------------------------------------------
//-------------------------




// import http from 'http'
// import express from 'express'


// const app = express();
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// app.get("/",(req,res)=>{
//     res.send(`<!DOCTYPE html>
//         <html lang="en">
//         <head>
//             <title>Form</title>
//         </head>
//         <body>
//             <h2>Registration Form</h2>
//             <form action="/submit" method="POST">
//                 <label>Name</label><br>
//                 <input type="text" name="name"><br><br>
                
//                 <label>Email</label><br>
//                 <input type="email" name="email"><br><br>
                
//                 <label>Phone number</label><br>
//                 <input type="tel" name="phone"><br><br>
                
//                 <label>Gender:</label><br>
//                 <input type="radio" name="gender" value="male" id="male">
//                 <label for="male">Male</label><br>
//                 <input type="radio" name="gender" value="female" id="female">
//                 <label for="female">Female</label><br>
//                 <input type="radio" name="gender" value="other" id="other">
//                 <label for="other">Other</label><br><br>
                
//                 <button type="submit">Submit</button>
//             </form>
//         </body>
//         </html>`)

// })
// app.post("/submit",(req,res) =>{
//     console.log(req.body);
//     res.send(`
//         Name:${req.body.name} <br>
//         email:${req.body.email}
//         `)
// })

// app.listen(3000, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
// });


//----------------------------------------------------



// import http from 'http'
// import express from 'express'

// const app = express();
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// app.get("/users/:id", (req,res)=>{
//     console.log(req.params.id);
//     res.send(`UserID:${req.params.id}`)
// })

// app.listen(3000, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
// });



//--------------------------------------------------------------------

/*

create an express server with a post api to register 
a student  1 accept student in an array of object 2 
store student in an array 3 return a sucees message 
along with the added student
*/


// import http from 'http'
// import express from 'express'

// const app = express();
// app.use(express.json());

// const students = [];

// app.post('/register', (req, res) => {
//     const student = req.body;
//     students.push(student);
    
//     res.send(`
//         Message: Student registered successfully <br>
//         Name: ${student.name} <br>
//         RollNo: ${student.rollNo} <br>
//         Course: ${student.course}
//     `);
// });

// app.listen(3000, () => {
//     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
// });

//------------------------------------------------------------


// import express from 'express'
// //const express = require('express)
// const app= express();

// app.use("/",(req,res,next)=>{
//     res.send('<h1>Hello world</h1>');
//     console.log('Hello World')
// })


// app.use("/profile",(req,res)=>{
// res.send('<h1>Hello world</h1>');
//     console.log('Hello World')
// });

// const PORT=3000;
// app.listen(PORT, () =>{
//     console.log(`server is running on port ${PORT}`);
// })




//--------------------------------------------------------


import http from 'http'
 import express from 'express'


 const app = express();
 app.use(express.urlencoded({ extended: true }));
 app.use(express.json());

 app.get("/",(req,res)=>{
     res.send(`<!DOCTYPE html>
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
         </html>`)

 })
 app.post("/submit",(req,res) =>{
     console.log(req.body);
     res.send(`
         Name:${req.body.name} <br>
         email:${req.body.email}
         `)
 })

 app.listen(3000, () => {
     console.log(`SERVER IS RUNNING ON PORT  ${3000}`);
  });
