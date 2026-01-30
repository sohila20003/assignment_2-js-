// Part1: Core Modules (
//  1. Use a readable stream to read a file in chunks and log each chunk.
//  const fs = require("fs");

// const readableStream = fs.createReadStream("./big.txt");

// readableStream.on("data", (chunk) => {
//     console.log("New Chunk:");
//     console.log(chunk.toString());
// });

// readableStream.on("end", () => {
//     console.log("Finished reading file.");
// });

// readableStream.on("error", (err) => {
//     console.error("Error:", err);
// });
// ***************************************
// 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// const fs = require("fs");
// const readableStream = fs.createReadStream("./source.txt");

// const writableStream = fs.createWriteStream("./dest.txt");

// readableStream.pipe(writableStream);

// writableStream.on("finish", () => {
//     console.log("File copied using streams");
// });

// readableStream.on("error", (err) => {
//     console.error("Error reading file:", err);
// });

// writableStream.on("error", (err) => {
//     console.error("Error writing file:", err);
// });
// ***************************************
// 3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// const fs = require("fs");
// const zlib = require("zlib");
// const { pipeline } = require("stream");
// const readableStream = fs.createReadStream("./big.txt");
// const writableStream = fs.createWriteStream("./data.txt.gz");
// const gzip = zlib.createGzip();
// pipeline(readableStream, gzip, writableStream, (err) => {
//     if (err) {
//         console.error("Pipeline failed:", err);
//     } else {
//         console.log("File compressed successfully");
//     }
// });
// ***************************************
// Part2: Simple CRUD Operations Using HTTP ( 5.5 Grades):
// For allthe following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// Do not store or manage data using arrays (0.5 Grades).
// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before) (1 Grade)
// o URL: POST /user
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//     if (req.method === "POST" && req.url === "/users") {
//         let body = "";

//         req.on("data", (chunk) => {
//             body += chunk.toString();
//         });

//         req.on("end", () => {
//             try {
//                 const newUser = JSON.parse(body);

//                 fs.readFile("users.json", "utf8", (err, data) => {
//                     if (err) {
//                         res.writeHead(500);
//                         return res.end("Error reading file");
//                     }

//                     const users = JSON.parse(data);

//                     const emailExists = users.some(
//                         (user) => user.email === newUser.email
//                     );

//                     if (emailExists) {
//                         res.writeHead(400);
//                         return res.end("Email already exists");
//                     }

//                     users.push(newUser);

//                     fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
//                         if (err) {
//                             res.writeHead(500);
//                             return res.end("Error writing file");
//                         }

//                         res.writeHead(201, { "Content-Type": "text/plain" });
//                         res.end("User added successfully");
//                     });
//                 });
//             } catch (error) {
//                 res.writeHead(400);
//                 res.end("Invalid JSON");
//             }
//         });
//     } else {
//         res.writeHead(404);
//         res.end("Route not found");
//     }
// });

// server.listen(4000, () => {
//     console.log("Server running on port 4000");
// });
// ***************************************
// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/id
// const express = require("express");
// const fs = require("fs");
// const app = express();

// app.use(express.json());

// const DATA_FILE = "./users.json";

// // PATCH /user/:id
// app.patch("/user/:id", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const updates = req.body;

//     // 1. Read the existing data
//     fs.readFile(DATA_FILE, "utf8", (err, data) => {
//         if (err) return res.status(500).json({ message: "Error reading file" });

//         let users = JSON.parse(data);
//         const userIndex = users.findIndex((u) => u.id === userId);

//         // 2. Check if user exists
//         if (userIndex === -1) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         // 3. Update only the fields provided in the request body
//         // We use the spread operator to merge the old data with the new updates
//         users[userIndex] = {...users[userIndex], ...updates };

//         // 4. Save the updated list back to the JSON file
//         fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), (err) => {
//             if (err) return res.status(500).json({ message: "Error saving data" });

//             res.json({
//                 message: "User updated successfully",
//                 user: users[userIndex],
//             });
//         });
//     });
// });

// app.listen(3000, () => console.log("Server running on port 3000"));
// ***************************************
// .4. Create an API that gets all users from the JSON file. (1 Grade)
// o URL: GET /user
// const express = require("express");
// const fs = require("fs");
// const app = express();

// app.use(express.json());

// const DATA_FILE = "./users.json";

// // PATCH /user/:id
// app.patch("/user/:id", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const updates = req.body;

//     // 1. Read the existing data
//     fs.readFile(DATA_FILE, "utf8", (err, data) => {
//         if (err) return res.status(500).json({ message: "Error reading file" });

//         let users = JSON.parse(data);
//         const userIndex = users.findIndex((u) => u.id === userId);

//         // 2. Check if user exists
//         if (userIndex === -1) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         // 3. Update only the fields provided in the request body
//         // We use the spread operator to merge the old data with the new updates
//         users[userIndex] = {...users[userIndex], ...updates };

//         // 4. Save the updated list back to the JSON file
//         fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), (err) => {
//             if (err) return res.status(500).json({ message: "Error saving data" });

//             res.json({
//                 message: "User updated successfully",
//                 user: users[userIndex],
//             });
//         });
//     });
// });
// // GET /user
// app.get("/user", (req, res) => {
//     fs.readFile(DATA_FILE, "utf8", (err, data) => {
//         if (err) {
//             return res.status(500).json({ message: "Error reading file" });
//         }

//         const users = JSON.parse(data);
//         res.json(users);
//     });
// });

// app.listen(3000, () => console.log("Server running on port 3000"));
// ***************************************
// 5.Create an API that gets User by ID. (1 Grade)
// o URL: GET /user/:id
// GET /user/:id
const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
const DATA_FILE = "./users.json";
app.get("/user/:id", (req, res) => {
    const userId = parseInt(req.params.id);

    fs.readFile(DATA_FILE, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "حدث خطأ أثناء قراءة الملف" });
        }

        const users = JSON.parse(data);

        const user = users.find((u) => u.id === userId);

        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: "User not found." });
        }
    });
});
app.listen(3000, () => console.log("Server running on port 3000"));