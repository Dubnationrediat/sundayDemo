// ~ step one : import modules
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

// ~ step two : initiate express
let app = express();

// ! Middleware ()

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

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

// ~ step seven : test api creation

app.get("/test", (req, res) => {
  res.send("backend is working!");
});

// ~ step eight : create table
app.get("/createTable", (req, res) => {
  let tableSchema = `CREATE TABLE if not exists userInfo(
    user_id int auto_increment,
    user_first_name varchar(255) null,
    user_last_name varchar(255) null,
    user_email varchar(255) not null,
    user_batch varchar(255) not null,
    user_group varchar(255) not null,
    user_course varchar(255) not null,
    PRIMARY KEY(user_id)
    )`;

  myDBconnection.query(tableSchema, (err, data, field) => {
    // ! err : if there is any error while executing .. display
    //! data : if there any incoming data from db
    //! field : any additional data about the incoming data

    if (err) {
      console.log(err);
    } else {
      res.send("Table created successfully");
    }
  });
});

//~ step nine : data insertion
app.post("/createUser", (req, res) => {
  const { firstName, lastName, email, batch, group, course } = req.body;

  let insertQuery = `
    INSERT INTO userInfo(
      user_first_name,
      user_last_name,
      user_email,
      user_batch,
      user_group,
      user_course
    )
    VALUES (?, ?, ?, ?, ?, ?)   
  `;

  myDBconnection.query(
    insertQuery,
    [firstName, lastName, email, batch, group, course],
    (err, data, field) => {
      if (err) {
        console.log(err);
      } else {
        res.send("data inserted successfully");
      }
    },
  );
});

// ~ step ten : getting user data
app.get("/getUserData", (req, res) => {
  let getAllUsersQuery = `
    SELECT * FROM userInfo   
  `;

  myDBconnection.query(getAllUsersQuery, (err, data, fields) => {
    if (err) {
      console.log(err);
    } else {
      res.send(data);
    }
  });
});

// & if you want to select in ASC DES  : SELECT * FROM userInfo ORDER BY id ASC/DESC , SELECT * FROM userInfo WHERE user_id =?

// ~ step eleven : update single data
app.patch("/user/:user_id", (req, res) => {
  const { user_id } = req.params;
  const { user_group } = req.body;
  let updateQuery = `
    UPDATE userInfo
    SET user_group = ?
    WHERE user_id = ?
  `;

  myDBconnection.query(
    updateQuery,
    [user_group, user_id],
    (err, data, field) => {
      if (err) {
        console.log(err);
      } else {
        res.send("user info updated!");
      }
    },
  );
});

// ~ step twelve : delete user data

app.delete("/user/:user_id", (req, res) => {
  const { user_id } = req.params;
  let deleteQuery = `
    DELETE FROM userInfo
    WHERE user_id = ?
  `;

  myDBconnection.query(deleteQuery, [user_id], (err, data, field) => {
    if (err) {
      console.log(err);
    } else {
      res.send("user data deleted!");
    }
  });
});

// ! better way of db and server connection (step six and three combined)

async function startServer() {
  try {
    myDBconnection.connect((err) => {
      if (err) {
        console.log(`database connection error : ${err}`);
        return;
      } else {
        console.log("Database connected successfully");
        let PORT = 8991;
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
