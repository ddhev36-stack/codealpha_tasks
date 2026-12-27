ShopSphere – E-Commerce Web Application
ShopSphere is a responsive e-commerce web application designed to provide users with a simple and convenient online shopping experience. It features product browsing, search, shopping cart functionality, wishlist management, and customer information collection using Google Apps Script and Google Sheets.
🌐 Live Website
https://codealphatask-phi.vercel.app/
✨ Features
- Responsive and user-friendly interface.
- Product categories and featured products.
- Product search functionality.
- Shopping cart management.
- Wishlist functionality.
- Customer information submission form.
- Google Apps Script integration.
- Automatic customer response storage in Google Sheets.
🛠️ Technologies Used
Technology	Purpose
HTML5	Website structure
CSS3	Styling and responsive design
JavaScript	Interactive functionality
Google Apps Script	Backend form processing
Google Sheets	Customer response storage
Vercel	Website deployment
📂 Project Structure
ShopSphere/
├── index.html
├── Code.gs
└── README.md
⚙️ Google Apps Script Integration
ShopSphere uses Google Apps Script to process customer form submissions.

The script supports:
- Receiving HTTP GET and POST requests.
- Collecting customer details.
- Automatically creating the required response sheet and headers.
- Saving customer information into Google Sheets.
- Recording submission timestamps.
Customer Data Structure
Field	Description
Name	Customer name
Email	Customer email address
Phone	Customer phone number
Timestamp	Submission date and time
Google Sheets Configuration
1. Create a Google Spreadsheet.
2. Open Extensions → Apps Script.
3. Add the Code.gs source code.
4. Configure the SPREADSHEET_ID in Script Properties.
5. Run setupSheet() to initialize the response sheet.
6. Deploy the script as a Web App.
7. Connect the deployment URL to the website's customer form.
🚀 Deployment
Frontend Deployment
- The website is deployed using Vercel.
- Push the project files to GitHub.
- Import the repository into Vercel.
- Deploy the website.
Backend Deployment
- The backend is deployed using Google Apps Script Web App.
- Configure the required spreadsheet ID.
- Set the appropriate web app access permissions.
- Connect the deployed Web App URL to the frontend.
📊 Data Storage
Customer form submissions are stored in Google Sheets through Google Apps Script.

This allows customer information to be collected and organized automatically without requiring a separate database server.
🎯 Project Objective
The main objective of ShopSphere is to develop a modern and responsive e-commerce platform while demonstrating frontend development, JavaScript functionality, backend integration, cloud-based data storage, and website deployment.
👨‍💻 Project Information
Project Name: ShopSphere
Project Type: E-Commerce Web Application
Frontend Hosting: Vercel
Backend: Google Apps Script
Database / Storage: Google Sheets
Developed as a practical web development project to demonstrate modern web technologies and application integration.
