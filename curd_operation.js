
const fs = require("fs"); 
 //1.CREATE - Create a file
  fs.writeFileSync("C:\\Users\\Sumit Agarwal\\OneDrive\\esktop\\Abes\\FSD\\mern_project\\server\\student.txt", "Student Data");
     console.log("File created successfully."); 
     // 2. READ - Read the file
      const data = fs.readFileSync("student.txt","utf8");
        console.log("File content:");
          console.log(data);
          // 3. UPDATE - Update the file
           fs.appendFileSync("student.txt", "Mame: ABES Engineering College");
             console.log("File updated successfully.");
              // Read updated file