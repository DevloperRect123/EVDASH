🚗 EV Population Analytics Dashboard

A responsive and interactive web dashboard built with React.js to visualize the Electric Vehicle population data. This project features user authentication, dynamic data fetching and parsing from a CSV file, and customizable themes.

✨ Features

Secure User Authentication: Complete login and signup flow using local storage for session persistence.

Protected Routes: The main dashboard is only accessible to authenticated users.

Dynamic Data Visualization: Key metrics and charts display insights on:

Total EV Count

Top Manufacturers

BEV vs. PHEV Market Share

Average Electric Range

EV Adoption Trend by Model Year

Top Counties by EV Registrations

Live CSV Parsing: Fetches and processes Electric_Vehicle_Population_Data.csv directly in the browser.


Responsive Design: A clean, modern UI that works seamlessly on desktop and mobile devices, built with Tailwind CSS.



🛠️ Technologies Used

Frontend: React.js

Routing: React Router DOM

Styling: Tailwind CSS

Icons: Lucide React

Charting Library: (This project is set up to use a library like Recharts or Chart.js)

🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

Prerequisites

You need to have Node.js and npm (or yarn) installed on your machine.

Installation

Clone the repository to your local machine:



Bash



git clone  https://github.com/DevloperRect123/EVDASH.git

Navigate to the project directory:



Bash



cd EVDASH

Install the dependencies:



Bash



npm install

(or yarn install if you use Yarn)

Add the Data File:

Download the Electric_Vehicle_Population_Data.csv file.

Place this file inside the /public folder in your project's root. The application is configured to fetch the data from this location.

Start the development server:



Bash



npm start

(or yarn start)

Open your browser and visit http://localhost:3000 to see the application live.

📋 Usage

Create an Account: When you first visit the application, you will be redirected to the login page. Click the "Sign up" link to create a new account. Your user credentials will be saved in the browser's local storage.

Log In: Use the credentials you just created to sign in.
Quick Login (Demo Credentials)

For immediate access to the dashboard, you can use the following test account.

Email: admin@gmail.com

Password: admin123

Note: Since the application stores user data in your browser's local storage, you will need to sign up with these credentials once the very first time you run the project. After that, you can log in directly with them.


Explore the Dashboard: Once logged in, you will be taken to the main dashboard where you can view all the data visualizations.

