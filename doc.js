<!DOCTYPE html>
<html lang = "en">
    <head> <meta charset="UTF-8"/>
    <meta name=" viewport" content = "width= device-width,initial-scale=1.0"/>
    <link rel ="" href="index.js" type="text">
<title>Upload file</title>
</head>
<body>
    <h1>upload file</h1>
    <%>
    <form action ="/upload" method ="post" enctype="multipart/form-data"></form>

        <input type ="file" name = "file" required>
        <button type = "submit">uplaod</button>
    </form>
    
<%>
        
</body>
</html>
