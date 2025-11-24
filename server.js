const express = require('express');
const app = express();
const connectDB = require('./utils/db');
const userRoutes = require('./routes/user');

app.use(express.json());    

app.use('/users', userRoutes);

connectDB();

app.get("/", (req, res)=>{
    res.send("mongo connected and working")
})


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
