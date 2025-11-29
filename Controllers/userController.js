const users=require('../Models/userSchema')


//register user
exports.register=async(req,res)=>{
    console.log("inside register function");
    const{username,email,password}=req.body

    try{
        const existingUser=await users.findOne({email})
        if(existingUser){
            res.status(406).json("User Already exist... Please login")
        }else{
            // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

            const newUser=new users({
                username,email,password:hashedPassword
            })
            await newUser.save()
            res.status(200).json(newUser)
        }

    }catch(err){
        res.status(401).json(err)

    }
    
}

// Login User
// exports.login = async (req, res) => {
//     console.log("Inside login function");
//     const { email, password } = req.body;

//     try {
//         const user = await users.findOne({ email });

//         if (!user) {
//             return res.status(404).json("User not found");
//         }

//         // Compare password with hashed password
//         const isMatch = await bcrypt.compare(password, user.password);

//         if (!isMatch) {
//             return res.status(401).json("Invalid credentials");
//         }

//         res.status(200).json("Login successful");
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };