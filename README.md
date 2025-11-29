## Node.js Mail Sending (API + EJS Form)
1.API Route (Postman / Mobile App / Frontend)
2.Web Route using EJS Form (Browser UI)

Emails are sent using Nodemailer + Gmail SMTP, and credentials are securely loaded from .env.

## Features
✔ Send email using API (JSON request)
✔ Send email using EJS form UI
✔ Use Gmail SMTP with App Password
✔ MVC folder structure
✔ .env for security
✔ Express + Nodemailer + EJS


#Start the server
nodemon index.js

## Sending Email Using API (Postman)
POST http://localhost:3000/api/send-mail
Request Body (JSON):

{
  "name": "Deepak",
  "email": "example@gmail.com"
}


## Sending Email Using Browser (EJS Form)
Step 1: Open form in browser
http://localhost:3000/send-mail-form

Step 2: Fill this form:
Name
Email
Submit → Email will be sent → Redirect to success page

Author
Deepak Kumar
Software Developer


