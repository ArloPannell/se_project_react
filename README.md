# Project 5: What 2 Wear - Weather App

## Overview

- Project Description
- Methods / Tools
- Git Hub
- Screenshots

### Project Description

This is the final project for the Software Engineering boot camp, and will be the vehicle to practice full stack development skills

- Create the entire site using React.js / Vite
- Follow design requirements included in the Figma specifications.
- Utilize Git Hub for version control, file management, and deployment.
- Create a dynamic layout, one that adapts to screen sizes and devices as described in the design document.
- Practice documentation skills, including creation and development of this file.
- Leverage Open Weather API to get current weather data.
- Detect the user's approximate location from their IP address (via ipapi.co) so the weather shown is local to them, with a default location as a fallback.
- Store user data in an online database

### Methods / Tools

- This is the Front end of the project, below is a link for the back end repository:
  https://github.com/ArloPannell/se_project_express
- The design requirements are in Figma--
  https://www.figma.com/design/bfVOvqlLmoKZ5lpro8WWBe/Sprint-14_-WTWR?node-id=0-1&p=f&t=VUL4cxDPCYdbFXK8-0

- React.js components make up the entire site, HTML is rendered dynamically

- Screenshots of the page are included in this file.

### Git Hub

Project is version controlled and deployed to Git Hub -

https://github.com/ArloPannell/se_project_react

### Project Explanation Video

A short video will be available once the project is complete

### Screenshots

Main view -- temperature information, location, and weather card are dynamic, based on the user's location (detected from their IP address) and weather data from the Open Weather API. With no user logged in, items from all users are shown. The guest can click on cards to enlarge the image, but cannot like or un-like a card, and cannot delete an item.

<img width="50%" height="50%" src="./src/assets/readme/wtwMain.png" alt="Main Screen">

Sign Up form -- implemented with /signup route and modal, all fields required with validation rules. There is an option to switch to the log in form if needed. Once a user creates and account, they are signed in on the main page, and the login token is saved in the local browser storage. If there is an email conflict at sign up, an error message is displayed for the user.

<img width="50%" height="50%" src="./src/assets/readme/wtwEmailConflict.png" alt="Sign Up Email Conflict>

<img width="50%" height="50%" src="./src/assets/readme/wtwSignUpErrors.png" alt="Sign Up Field Errors>

<img width="50%" height="50%" src="./src/assets/readme/wtwSignUp.png" alt="Sign Up Fields">

Once signed in, the user can like or un-like items on this main page, and can see items from all users. If they created the item, they can delete it in card view, otherwise the delete option is not available.

<img width="50%" height="50%" src="./src/assets/readme/wtwSignUpComplete.png" alt="Sign Up Complete">

<img width="50%" height="50%" src="./src/assets/readme/wtwProfileLikedItem.png" alt="Liked Item in Profile">

<img width="50%" height="50%" src="./src/assets/readme/wtwCanDelete.png" alt="Delete Card">

<img width="50%" height="50%" src="./src/assets/readme/wtwNoDelete.png" alt="No Delete Option">

Sign In form - If the user has an account, they can sign in using the /signin route. Fields are validated, and login failure leaves the form open for the person to try again.

<img width="50%" height="50%" src="./src/assets/readme/wtwSignInFieldErrors.png" alt="Sign In Field Errors">

Clicking on the user name in the header goes to a profile page. A logged in user can add new clothing items, and can like / unlike items they uploaded. The profile items pane only shows items created by the logged in user. These items can be deleted by clicking on the item, then clicking on the delete button, and confirming the deletion. There is also an option to change the Name and Avatar URL, as well as add new clothing items with field validation. The user can also log out from this screen, removing the token from the local storage and returning them to the home page.

<img width="50%" height="50%" src="./src/assets/readme/wtwAdd.png" alt="New Item Add">

<img width="50%" height="50%" src="./src/assets/readme/wtwAddErrors.png" alt="New Item Add Errors">
