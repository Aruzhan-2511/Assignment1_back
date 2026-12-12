# Assignment 1: Server-Side Programming Fundamentals with Node.js

## BMI Calculator with Routing in Node.js

**Name:** Aruzhan Kazhumuratova

**Group:** SE-2511

## Objective

The objective of this assignment is to learn how to create a server using Node.js and Express, work with HTTP requests and routing, and build a simple BMI calculator.

## Step 1. Create a New Node.js Project

First, I created a new project in VS Code. I used `npm init -y` to initialize the project and `npm install express` to install Express.
<img width="1343" height="775" alt="step1" src="https://github.com/user-attachments/assets/da817bd2-76ae-40a0-b8f6-f3e278e8fbfd" />

## Step 2. Create an Express Server

I created a `server.js` file, imported Express, and created a server that listens on port 3000. Then I used `node server.js` to start the server and checked that it was running.
<img width="1340" height="777" alt="step2" src="https://github.com/user-attachments/assets/ba1fd355-3713-4fd3-9906-0476c1a082ac" />

## Step 3. Add Middleware

I used `express.urlencoded()` to process form data and `express.static()` to serve static files from the public folder. The weight and height values are received using `req.body`.
<img width="1335" height="305" alt="step3" src="https://github.com/user-attachments/assets/71dd2b75-24c9-445e-a7c3-d4466d640e97" />

## Step 4. Create the BMI Calculator Endpoint

I created two routes. The GET route displays the HTML form, and the POST route receives the weight and height and calculates the BMI. I also added server-side validation to check that both inputs are finite and positive numbers.
<img width="1440" height="900" alt="step4" src="https://github.com/user-attachments/assets/dd3bab1d-7cdc-4fc9-a860-6507b3563c4c" />

## Step 5. Return the BMI Result

After entering the weight and height, the user clicks the "Calculate BMI" button. The server calculates the BMI, determines its category, and displays the result on the web page.
<img width="1440" height="810" alt="step5" src="https://github.com/user-attachments/assets/d3ad752f-fdc0-413b-b400-111cdc03d551" />

## Step 6. Enhance User Interface

I added CSS to style the form, input fields, button, and page layout. I also made the page responsive for different screen sizes. Each BMI category is displayed in a different color. If the user enters invalid values, an error message is displayed.
<img width="1440" height="811" alt="step6" src="https://github.com/user-attachments/assets/4ce28a58-b490-4afb-8fc1-7369493841b2" />

## Conclusion

In this assignment, I learned how to create a simple web application using Node.js and Express, work with GET and POST requests, use middleware, and validate user input on the server side. I also practiced using HTML and CSS to create a responsive user interface and GitHub to manage my project.


