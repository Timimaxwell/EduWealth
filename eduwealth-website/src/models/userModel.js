class User {
    constructor(username, password, email, role) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.role = role; // e.g., student, teacher, community leader
    }

    // Method to save the user to the database
    save() {
        // Logic to save the user to the database
    }

    // Method to find a user by username
    static findByUsername(username) {
        // Logic to find a user by username
    }

    // Method to update user details
    update(details) {
        // Logic to update user details
    }

    // Method to delete the user
    static deleteUser(username) {
        // Logic to delete the user
    }
}

module.exports = User;