const express = require('express');
const router = express.Router();
const User = require('../models/userSchema');

const { registerUser } = require('../controllers/userController');

router.post('/register', registerUser);
router.get('/', async(req,res)=>{
    const users = await User.find();

    res.status(200).json({
            status: "success",
            count:users.length,
            data: users
        });
})
module.exports = router;