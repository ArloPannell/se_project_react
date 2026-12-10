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

Main view -- temperature information, location, and weather card are dynamic, based on the user's location (detected from their IP address) and weather data from the Open Weather API

<img width="50%" height="50%" src="./src/assets/readme/wtwMain.png" alt="Main Screen">

#### Sign Up

Sign up form for a new user

<img width="50%" height="50%" src="./src/assets/readme/wtwSignUp.png" alt="Sign Up">

Sign up form validation -- each field shows an error and the Sign Up button is disabled until the form is valid

<img width="50%" height="50%" src="./src/assets/readme/wtwSignUpErrors.png" alt="Sign Up Errors">

Sign up with an email that already has an account shows an error above the Sign Up button

<img width="50%" height="50%" src="./src/assets/readme/wtwEmailConflict.png" alt="Email Conflict">

After signing up, the user is logged in and the header shows their name and avatar

<img width="50%" height="50%" src="./src/assets/readme/wtwSignUpComplete.png" alt="Sign Up Complete">

#### Log In

Log in form validation -- field errors appear and the Log In button stays disabled until the form is valid

<img width="50%" height="50%" src="./src/assets/readme/wtwSignInFieldErrors.png" alt="Log In Field Errors">

Log in with the wrong email or password shows an error above the Log In button

<img width="50%" height="50%" src="./src/assets/readme/wtwSignInFailed.png" alt="Log In Failed">

#### Clothing Items

Form to add a new clothing item

<img width="50%" height="50%" src="./src/assets/readme/wtwAdd.png" alt="New Item Add">

Add item form validation -- the Add garment button stays disabled until the form is valid

<img width="50%" height="50%" src="./src/assets/readme/wtwAddErrors.png" alt="Add Item Errors">

Item preview for an item the user owns, with the option to delete it

<img width="50%" height="50%" src="./src/assets/readme/wtwCanDelete.png" alt="Can Delete">

Item preview for an item owned by another user -- no delete option

<img width="50%" height="50%" src="./src/assets/readme/wtwNoDelete.png" alt="No Delete">

#### Profile

Profile page showing the user's own items, with a liked item marked by a filled heart

<img width="50%" height="50%" src="./src/assets/readme/wtwProfileLikedItem.png" alt="Profile Liked Item">
