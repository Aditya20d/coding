import User from "../model/User.js"
import bcrypt from "bcryptjs"



const generateToken = (id) => {
  return jwt.sign({id},process.env.JWT_SECRET,{expires : "30d"}) 
}


const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  console.log(req.body)
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({name , email , hashedPassword})

    if(newUser){
      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      const message = `
      <h2>Welcome to ShopNest, ${name}!</h2>
      <p>Thank you for registering on our platform.</p>
      <p>Your one-time verification/discount OTP is: <strong>${otp}</strong></p>
    `;

    await sendEmail({
      email: User.email,
      subject: 'Welcome to ShopNest - Your OTP',
      message
    });

    res.status(201).json({
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      token: generateToken(newUser._id)
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
} catch (error) {
  res.status(500).json({ message: error.message });
}
};



const loginUser = async (req, res) => {


  try{
  const {email , password} = req.body;
  const existingUser = await User.findOne({email});
  if(!existingUser){
    return res.status(400).json({message : "User not found"})
  }

  const match = await bcrypt.compare(password, User.password);
  if(!match){
    return res.status(400).json({message : "Password is incorrect"})
  }


  res.status(201).json({
    _id: existingUser._id,
    name: existingUser.name,
    email: existingUser.email,
    role: existingUser.role,
    token: generateToken(newUser._id)
  });
  
}catch (error) {
res.status(500).json({ message: error.message });
}

}

const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export { registerUser, loginUser, getUsers };