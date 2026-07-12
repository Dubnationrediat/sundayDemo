// ============================================================
// script.js — Admin Dashboard JavaScript
//
// This file handles all the interactive behaviour:
//   1. loadUsers()    — fetch all users and show them in the table
//   2. addUser()      — read the form and POST a new user
//   3. openUpdateModal() — open the modal and remember which user to update
//   4. updateGroup()  — PUT the new group for the remembered user
//   5. deleteUser()   — DELETE a user immediately
// ============================================================

// ---- Base URL for all API calls ----
// Change this if your backend runs on a different port or host.
// const API_URL = "";

// ---- Variable to remember which user is being updated ----
// When the "Update Group" button is clicked we save the user's id here
// so that updateGroup() knows which user to send the PUT request for.
let currentUserId = null;

// ---- Bootstrap modal instance ----
// We create this once so we can open/close it from JavaScript.
let updateModal = null;

// ============================================================
// 1. loadUsers()
//    Called when the page loads, and after every add/update/delete.
//    Fetches the list of users from the backend and rebuilds the table.
// ============================================================
function loadUsers() {
  // Send a GET request to the backend
  fetch("http://localhost:8991/getUserData")
    .then(function (response) {
      // Convert the response to a JavaScript array
      console.log(response);
      return response.json();
    })
    .then(function (users) {
      // Get the <tbody> element where we will put the rows
      const tbody = document.getElementById("userTableBody");

      // Clear any existing rows first
      tbody.innerHTML = "";

      // Loop through every user and create a table row for each one
      users.forEach(function (user) {
        // Create a new <tr> element
        const row = document.createElement("tr");

        // Fill the row with the user's data
        // Each <td> holds one piece of information
        row.innerHTML = `
          <td>${user.user_user_id}</td>
          <td>${user.user_first_name}</td>
          <td>${user.user_last_name}</td>
          <td>${user.user_email}</td>
          <td>${user.user_batch}</td>
          <td>${user.user_group}</td>
          <td>${user.user_course}</td>
          <td>
            <div class="action-buttons">
              <!-- Yellow button: opens the Update Group modal -->
              <button
                class="btn btn-update-group"
                onclick="openUpdateModal(${user.user_id})"
              >
                Update Group
              </button>

              <!-- Red button: deletes the user immediately -->
              <button
                class="btn btn-delete-user"
                onclick="deleteUser(${user.user_id})"
              >
                Delete User
              </button>
            </div>
          </td>
        `;

        // Add the row to the table body
        tbody.appendChild(row);
      });
    })
    .catch(function (error) {
      // If something goes wrong (e.g. backend is offline) log the error
      console.error("Error loading users:", error);
    });
}

// ============================================================
// 2. addUser()
//    Reads the form inputs and sends a POST request to create a new user.
//    After success, the form is cleared and the table is reloaded.
// ============================================================
function addUser() {
  // Read values from each input field
  const first_name = document.getElementById("firstName").value;
  const last_name = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const batch = document.getElementById("batch").value;
  const group = document.getElementById("group").value;
  const course = document.getElementById("course").value;
  console.log(first_name, last_name, email, batch, group, course);
  // Send a POST request with the form data as JSON
  fetch("http://localhost:8991/createUser", {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // tell the server we are sending JSON
    },
    body: JSON.stringify({
      firstName: first_name,
      lastName: last_name,
      email: email,
      batch: batch,
      group: group,
      course: course,
    }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      // Clear the form inputs after the user is added
      document.getElementById("firstName").value = "";
      document.getElementById("lastName").value = "";
      document.getElementById("email").value = "";
      document.getElementById("batch").value = "";
      document.getElementById("group").value = "";
      document.getElementById("course").value = "";

      // Reload the table so the new user appears
      loadUsers();
    })
    .catch(function (error) {
      console.error("Error adding user:", error);
    });
}

// ============================================================
// 3. openUpdateModal(id)
//    Saves the user's id and opens the Bootstrap modal.
//    Called when any "Update Group" button is clicked.
// ============================================================
function openUpdateModal(id) {
  // Remember which user we are updating
  currentUserId = id;

  // Clear whatever was typed in the modal input last time
  document.getElementById("newGroupInput").value = "";

  // Create the Bootstrap modal object (only once) and show it
  if (!updateModal) {
    updateModal = new bootstrap.Modal(
      document.getElementById("updateGroupModal"),
    );
  }
  updateModal.show();
}

// ============================================================
// 4. updateGroup()
//    Reads the new group name from the modal input and sends a PUT request.
//    Called when the "Change Group" button inside the modal is clicked.
// ============================================================
function updateGroup() {
  // Read the new group value from the modal input
  const newGroup = document.getElementById("newGroupInput").value;
  // Send a PUT request to update only this user's group
  fetch(`http://localhost:8991/user/${currentUserId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_group: newGroup,
    }),
  })
    .then(function (response) {
      return response;
    })
    .then(function (data) {
      // Close the modal
      updateModal.hide();

      // Clear the input for next time
      document.getElementById("newGroupInput").value = "";

      // Reload the table to show the updated group
      loadUsers();
    })
    .catch(function (error) {
      console.error("Error updating group:", error);
    });
}

// ============================================================
// 5. deleteUser(id)
//    Immediately sends a DELETE request for the given user.
//    No confirmation dialog — the user is deleted right away.
// ============================================================
function deleteUser(user_id) {
  // Send a DELETE request to the backend
  fetch(`http://localhost:8991/user/${user_id}`, {
    method: "DELETE",
  })
    .then(function (response) {
      // Reload the table so the deleted user disappears
      loadUsers();
    })
    .catch(function (error) {
      console.error("Error deleting user:", error);
    });
}

// ============================================================
// Run loadUsers() as soon as the page is ready
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  loadUsers();
});
