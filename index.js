const fs = require("node:fs");
const path = require("node:path");
const { createGzip } = require("node:zlib");

// Part1: Core Modules
// -------------------
// 1. Use a readable stream to read a file in chunks and log each chunk.

// const readFileStream = fs.createReadStream(path.resolve("./big.txt"), {
//   encoding: "utf-8",
//   highWaterMark: 100,
// });

// readFileStream.on("data", (chunk) => {
//   console.log('-----------------------');
//   console.log(chunk);
// });

// -------------------
// 2. Use readable and writable streams to copy content from one file to another.
// -------------------

// const readFileStream = fs.createReadStream(path.resolve('./source.txt'), { encoding: "utf-8" });
// const writeFileStream = fs.createWriteStream(path.resolve("./dest.txt"))
// readFileStream.pipe(writeFileStream)

// -------------------
// 3. Create a pipeline that reads a file, compresses it, and writes it to another file.
// -------------------

// const gzip = createGzip();
// const readFileStream = fs.createReadStream(path.resolve('./data.txt'), { encoding: "utf-8" });
// const writeFileStream = fs.createWriteStream(path.resolve("./data.txt.gz"))
// readFileStream.pipe(gzip).pipe(writeFileStream)

// ==========================================================================
// Part2: Simple CRUD Operations Using HTTP
// -------------------

// const http = require("node:http");
// const port = 3001;

// const users = [];

// const server = http.createServer((req, res) => {
//   const { method, url } = req;
//   if (method === "GET" && url === "/") {
//     res.writeHead(200, { "Content-Type": "application/json" });
//     return res.end(JSON.stringify({ users }));
//   }
//   // URL: /user
//   else if (method === "GET" && url === "/user") {
//     res.writeHead(200, { "Content-Type": "application/json" });
//     return res.end(JSON.stringify({ users }));
//   } else if (method === "GET" && url.startsWith("/user/")) {
//     const id = parseInt(url.split("/")[2]);
//     const user = users.find((user) => user.id === id);
//     if (!user) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User ID not found." }));
//     }
//     res.writeHead(200, { "Content-Type": "application/json" });
//     return res.end(JSON.stringify({ user }));
//   } else if (method === "POST" && url === "/user") {
//     let data = "";
//     req.on("data", (chunk) => (data += chunk));
//     req.on("end", () => {
//       const newUser = JSON.parse(data);
//       const userExists = users.find((user) => user.email === newUser.email);
//       if (userExists) {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "Email already exists." }));
//       } else {
//         users.push({ id: users.length + 1, ...newUser });
//         res.writeHead(200, { "Content-Type": "application/json" });
//         return res.end(
//           JSON.stringify({ message: "User added successfully.", users })
//         );
//       }
//     });
//   } else if (method === "PATCH" && url.startsWith("/user/")) {
//     const id = parseInt(url.split("/")[2]);
//     let data = "";
//     req.on("data", (chunk) => (data += chunk));
//     req.on("end", () => {
//       const updatedUser = JSON.parse(data);
//       let user = users.find((user) => user.id === id);
//       if (!user) {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "User ID not found." }));
//       } else {
//         user.age = updatedUser.age;
//         res.writeHead(200, { "Content-Type": "application/json" });
//         return res.end(
//           JSON.stringify({ message: "User age updated successfully.", user })
//         );
//       }
//     });
//   } else if (method === "DELETE" && url.startsWith("/user/")) {
//     const id = parseInt(url.split("/")[2]);
//     let userIndex = users.findIndex((user) => user.id === id);
//     console.log(userIndex);

//     if (userIndex === -1) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User ID not found." }));
//     }
//     users.splice(userIndex, 1);
//     res.writeHead(200, { "Content-Type": "application/json" });
//     return res.end(
//       JSON.stringify({ message: "User deleted successfully.", users })
//     );
//   }
// });

// server.listen(port, () => console.log(`Server is running port ${port}`));
// server.on("close", () => console.log("Server is close"));

// server.on("error", (error) => {
//   if (error.code == "EADDRINUSE") {
//     console.log(error);

//     server.close();
//   } else console.log(error);
// });

// ==========================================================================
// Part3: Node Internals
// -------------------

// 1. What is the Node.js Event Loop?
// The Node.js Event Loop is a mechanism that allows Node.js to perform non-blocking I/O operations by offloading operations to the system kernel whenever possible. It continuously checks the call stack and the callback queue, executing callbacks when the call stack is empty.

// 2. What is Libuv and What Role Does It Play in Node.js? 
// Libuv handles the event loop, thread pool, and various system operations, enabling Node.js to perform non-blocking operations efficiently.

// 3. How Does Node.js Handle Asynchronous Operations Under the Hood?
// Node.js uses the event loop and Libuv to manage asynchronous operations. When an asynchronous operation is initiated, it is offloaded to the system kernel or a thread pool. Once the operation is complete, a callback is placed in the callback queue, which the event loop processes when the call stack is empty.

// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
// The call stack is where function calls are placed and executed. 
// The event queue (or callback queue) holds callbacks that are ready to be executed once the call stack is empty. 
// The event loop continuously checks the call stack and the event queue, moving callbacks from the queue to the stack for execution when the stack is empty.

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?
// The Node.js thread pool is a collection of threads used to handle asynchronous operations that cannot be performed by the system kernel, 
// such as file system operations and DNS lookups. The default size is 4, but it can be increased up to 128 for better performance in applications with many concurrent asynchronous operations.

// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
// Node.js handles blocking code execution by executing it on the main thread, which can lead to performance issues if the blocking operation takes a long time. 
// Non-blocking code execution is handled using the event loop and asynchronous callbacks, allowing other operations to continue while waiting for the non-blocking operation to complete.