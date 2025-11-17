const http = require('http');

http.createServer((req, res) => {  
    res.write(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First NodeJS</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background-color: #9ED8E1; /* พื้นหลังสีฟ้าอ่อน */
        }
        .container {
            padding: 40px;
        }
        h1 {
            color: #0A3D62; /* สีหัวข้อ */
            margin-bottom: 20px;
        }
        p {
            color: #1B1B1B;
            font-size: 18px;
            line-height: 1.6;
            max-width: 1200px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to My First NodeJS</h1>
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia 
            deserunt mollit anim id est laborum.
        </p>
    </div>
</body>
</html>
`);
    res.end();}).listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});