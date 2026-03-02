const user = require("../models/users");

async function handleGetAllUsers(req, res) {
  try {
    const allDbUsers = await user.find({});
    return res.json(allDbUsers);
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
}

async function handleGetUserById(req, res) {
  const users = await user.findById(req.params.id);
  if (!users)
    return res.status(404).json({ error: "user not found", success: false });
  return res.json(users);
}

async function handleUpdateUserById(req, res) {
  try {
    const allowedUpdates = [
      "firstName",
      "lastName",
      "email",
      "jobTitle",
      "gender",
    ];
    const updates = {};
    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedUser = await user.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.json({
      status: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
}

async function handleDeleteUserById(req, res) {
  try {
    const userId = req.params.id;
    await user.findByIdAndDelete(userId);

    if (!userId) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.json({ status: true, message: "User deleted successfully" });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
}

async function handleCreateNewUser(req, res) {
  try {
    const { firstName, lastName, email, jobTitle, gender } = req.body;

    // 1️⃣ Validate required fields
    if (!firstName || !email || !jobTitle || !gender) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    // 2️⃣ Check if user already exists
    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: `User with this ${email} already exists`,
      });
    }

    // 3️⃣ Create user
    const newUser = await user.create({
      firstName,
      lastName,
      email,
      jobTitle,
      gender,
    });

    return res.status(201).json({
      success: true,
      id: newUser._id,
      message: "User created successfully",
    });
  } catch (error) {
    // 4️⃣ Handle duplicate key error (extra safety)
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "User with these credentials already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUser,
};
