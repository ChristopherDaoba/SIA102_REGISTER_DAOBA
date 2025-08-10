const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Form</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f8f9fa;
            background: linear-gradient(135deg, #f8fffd 0%, #e6f6ee 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }
        
        .form-container {
            background-color: rgba(255, 255, 255, 0.9);
            border-radius: 16px;
            box-shadow: 
                0 4px 30px rgba(0, 0, 0, 0.1),
                0 0 0 1px rgba(84, 215, 117, 0.1);
            backdrop-filter: blur(5px);
            padding: 32px;
            width: 100%;
            max-width: 400px;
        }
        
        h1 {
            color: #2e8b57;
            font-weight: 800;
            letter-spacing: -0.5px;
            font-size: 24px;
            margin-bottom: 25px;
            text-align: center;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        label {
            display: block;
            margin-bottom: 8px;
            color: #2e8b57;
            font-size: 15px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-size: 14px;
            font-weight: 600;
        }
        
        input[type="text"],
        input[type="email"],
        input[type="password"] {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid #c1f0c1;
            border-radius: 8px;
            background-color: #f8fff8;
            font-size: 16px;
            transition: border-color 0.3s ease;
        }
        
        input:focus {
            outline: none;
            border-color: #32cd32;
            box-shadow: 0 0 0 3px rgba(50, 205, 50, 0.2);
        }
        
        button, .button {
            color: white;
            border: none;
            border-radius: 4px;
            padding: 12px 20px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        button.primary {
            background: linear-gradient(to right, #32cd32, #7cfc00);
            border-radius: 50px;
            width: 100%;
        }
        
        button.secondary {
            background: transparent;
            border: 2px solid #32cd32;
            color: #32cd32;
            width: 100%;
        }
        
        .button-group {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
        
        button:hover {
            opacity: 0.9;
        }
        
        button.primary:hover {
            background-color: #3a7bc8;
        }
        
        button.secondary:hover {
            background-color: #5a6268;
        }
    </style>
</head>
<body>
    <div class="form-container">
        <h1>Register</h1>
        <form id="registerForm">
            <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" placeholder="Enter your full name" required>
            </div>
            
            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="Enter your email" required>
            </div>
            
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="Enter your password" required>
            </div>
            
            <div class="button-group">
                <button type="submit" class="primary">Submit</button>
                <button type="reset" class="secondary">Cancel</button>
            </div>
        </form>
    </div>
</body>
</html>





`);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });
