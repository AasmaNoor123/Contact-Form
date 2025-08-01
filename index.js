const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;
// Middleware to handle form data
app.use(express.urlencoded({ extended: true }));

// Serve HTML form
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname, "index.html"));
})
// Handle form submission
app.post('/submit',(req,res)=>{
//All data of form save here contact variable.
    const contact = req.body;
// Load old contacts.
    let contacts = [];
    if(fs.existsSync('contacts.json')){
    contacts = JSON.parse(fs.readFileSync('contacts.json'));
    }

// Add new contact
contacts.push(contact);
res.send('Thank you , your message has been received...')
// Save updated list
    fs.writeFileSync('contacts.json', JSON.stringify(contacts, null, 2));
    res.send('Thank you! Your message has been received...✔');

})
// Start server
// app.listen(port, () => {
//     console.log(`Server is running at http://localhost:${port}`);
//   });

app.listen(port, ()=>{
    // console.log('http://localhost:port');
    console.log(`Server is running at http://localhost:${port}`)

})