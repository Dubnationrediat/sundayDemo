// ~ step one : import modules
const express = require("express");
const mysql = require("mysql2");

// ~ step two : initiate express
let app = express();

// ~ step four : setup db connection
let myDBconnection = mysql.createConnection({
  user: "crudpracticeuser",
  password: "crudpracticeuser@1234",
  host: "localhost",
  database: "crudPracticeDB",
});

// ~ step five : setup db and user in phpMyAdmin

// // ~ step six : connect with db
// myDBconnection.connect((err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("db connected successfully");
//   }
// });

// ~ step three : create server
// let PORT = 4678;
// app.listen(PORT, (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(`server is listening to port ${PORT}`);
//   }
// });
// ! better way of db and server connection (step six and three combined)

async function startServer() {
  try {
    myDBconnection.connect((err) => {
      if (err) {
        console.log(`database connection error : ${err}`);
        return;
      } else {
        console.log("Database connected successfully");
        let PORT = 4678;
        app.listen(PORT, () => {
          console.log(`Server is listening on localhost:${PORT}`);
        });
      }
    });
  } catch (err) {
    console.error("Failed to connect to database:", err);
  }
}

startServer();
