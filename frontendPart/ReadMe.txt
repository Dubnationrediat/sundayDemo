 ⚠️ This is just AI generated form, so dont worry about its logic or connection, just focus on the backend part mainly

-------------------------------------------------------------
👉 if you want to have the same look as mine using better comment, make sure you installed better comment, and do the following 
step 1️⃣ : if your in windows (ctrl + shift + p  ) and if your in mac (cmd + shift+ p)
step 2️⃣ : type "setting.json" in the search bar and select "OPEN user settings (JSON)"
step 3️⃣ : inside the opened file past the following after comma at teh end as its object inside the main bracket 
  "better-comments.tags": [
    {
      "tag": "!",
      "color": "#FF2D00",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "`",
      "color": "#FE7E0F",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "@",
      "color": "#74125C",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "#",
      "color": "#ADD8E6",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "?",
      "color": "#3498DB",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "$",
      "color": "#474747",
      "strikethrough": true,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "&",
      "color": "#FFFF00",
      "strikethrough": false,
      "underline": false,
      "bold": false,
      "italic": false
    },
    {
      "tag": "*",
      "color": "#98C379",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "^",
      "color": "#FFC0CB",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    },
    {
      "tag": "~",
      "color": "#FF69B4",
      "strikethrough": false,
      "underline": false,
      "backgroundColor": "transparent",
      "bold": false,
      "italic": false
    }
  ],

----------------------------------------------------------------------------------
👍 prompt i used to generate the dashboard using AI : 
Create a responsive Admin Dashboard using HTML, CSS, Bootstrap 5, and vanilla JavaScript based on the provided design.

Requirements:

1. The page should have a large heading titled "Admin Dashboard".

2. Divide the page into two sections:

   * Left section: a form for adding new users.
   * Right section: a table displaying all registered users.

3. The Add New User form should contain:

   * First Name
   * Last Name
   * Email
   * Batch
   * Group
   * Course
   * An orange "Add User" button

4. The User Information table should display:

   * ID
   * First Name
   * Last Name
   * Email
   * Batch
   * Group
   * Course
   * Actions

5. The design should use an orange theme:

   * Orange section headings
   * Orange bordered cards
   * Rounded corners
   * Modern professional appearance
   * Responsive layout for different screen sizes

6. When the page loads, it should automatically request all users from a backend API and display them inside the table.

7. When the Add User button is clicked:

   * Read all values from the form.
   * Send the data to the backend API.
   * Clear the form after successful submission.
   * Refresh the table so the new user appears immediately.

8. Each table row should contain:

   * A yellow "Update Group" button.
   * A red "Delete User" button.

9. When the Update Group button is clicked:

   * Open a Bootstrap modal window.
   * Allow the user to enter a new group name.
   * Remember which user was selected.
   * Send the updated group to the backend API.
   * Close the modal after success.
   * Refresh the table to show the updated group.

10. When the Delete User button is clicked:

    * Send a request to delete the selected user.
    * Refresh the table after successful deletion.

11. Use the Fetch API for all communication with the backend.

12. Organize the solution into three separate files:

    * index.html
    * style.css
    * script.js

13. Add detailed comments throughout the code explaining every major section so that beginner students can easily understand the implementation.

Generate complete production-ready code for all three files.

//---------------------------------------------------------