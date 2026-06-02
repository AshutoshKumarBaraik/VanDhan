package com.vandhan.db;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {
    // FIX: Changed to lowercase to match your actual MySQL 'SHOW DATABASES' output
    private static final String URL = "jdbc:mysql://localhost:3306/vandhan_marketplace";
    private static final String USER = "root"; 
    // Ensure this matches exactly what you typed to enter the MySQL monitor
    private static final String PASSWORD = "admin@123"; 

    private static Connection connection = null;

    private DBConnection() {} 

    public static Connection getConnection() {
        try {
            // Check if connection is null or has been closed/timed out
            if (connection == null || connection.isClosed()) {
                // Loading the modern MySQL Driver
                Class.forName("com.mysql.cj.jdbc.Driver");
                connection = DriverManager.getConnection(URL, USER, PASSWORD);
                
                // Using System.err so it shows up clearly in your Node.js console
                System.err.println(">>> [SUCCESS] Connected to vandhan_marketplace database.");
            }
        } catch (ClassNotFoundException e) {
            System.err.println(">>> [DATABASE ERROR] MySQL Driver (JAR) is missing!");
        } catch (SQLException e) {
            System.err.println(">>> [DATABASE ERROR] Connection Failed! Details: " + e.getMessage());
        }
        return connection;
    }
}