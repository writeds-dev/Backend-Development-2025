const express = require("express");
const app = express();
const userModel = require("./usermodel"); // Remove duplicate import

// Basic route to test if server is running
app.get('/', (req, res) => {
    res.send("Hey, the server is running here!");
});

// Email validation function
const validateEmail = (email) => {
    const regex = /\S+@\S+\.\S+/;
    return regex.test(email);
};

// Create a user
app.get('/create', async (req, res) => {
    try {
        const email = "okaysendme01@domain.com";

        if (!validateEmail(email)) {
            return res.status(400).send("Invalid email format");
        }

        let userCreated = await userModel.create({
            name: "dev",
            email: email,
            username: "dev-sharma01"
        });
        res.send(userCreated);
    } catch (error) {
        console.error(error);
        res.status(500).send("An error occurred while creating the user.");
    }
});

// Update a user
app.get("/update", async (req, res) => {
    try {
        let userUpdate = await userModel.findOneAndUpdate(
            { username: "dev-sharma01" },
            { name: "sharma" },
            { new: true }
        );

        if (userUpdate) {
            res.send(userUpdate);
        } else {
            res.status(404).send("User not found");
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Error occurred while updating user");
    }
});

// Read user data
app.get("/read", async (req, res) => {
    try {
        let userRead = await userModel.find({ username: "dev-sharma01" });
        res.send(userRead);
    } catch (error) {
        console.error(error);
        res.status(500).send("An error occurred while fetching user data.");
    }
});

// Delete a user
app.get("/delete", async (req, res) => {
    try {
        let userDelete = await userModel.findOneAndDelete({ username: "dev-sharma01" });
        if (userDelete) {
            res.send(`User with username dev-sharma01 has been deleted.`);
        } else {
            res.status(404).send("User not found.");
        }
    } catch (error) {
        console.log("Error found", error);
        res.status(500).send("An error occurred while deleting the user.");
    }
});

// Start the server
app.listen(3000, () => {
    console.log("Server is started on port 3000...");
});