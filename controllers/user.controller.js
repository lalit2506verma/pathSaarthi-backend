import { prisma } from "../lib/prisma.js";

export const createUser = async (request, response) => {
  try {
    // check user email ID already exist or not
    const newUser = request.body;
    const existingUser = await prisma.user.findUnique({
      where: { email: newUser.email },
    });

    if (existingUser) {
      return response.status(409).json({ error: "User already registered" });
    }

    // User email ID do not exist - New User can be created
    const user = await prisma.user.create({
      data: {
        email: newUser.email,
        name: newUser.name,
        phoneNumber: newUser.phoneNumber,
        gender: newUser.gender,
        address: newUser.address,
        city: newUser.city,
        pincode: newUser.pincode,
        landmark: newUser.landmark || "",
        password: newUser.password,
        role: "USER",
      },
    });

    return response
      .status(201)
      .json({ message: "User is successfully created", user });
  } catch (err) {
    console.error("Error creating user: ", err);
    return response.status(500).json({ error: "Internal Server Error" });
  }
};


