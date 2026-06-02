package com.vandhan.dao;

import com.vandhan.db.DBConnection;
import com.vandhan.models.User;
import java.sql.*;

public class UserDAO {

    public User login(String username, String password) {
        String sql = "SELECT * FROM users WHERE username = ? AND password_hash = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, username);
            stmt.setString(2, password);

            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    return new User(
                        rs.getInt("user_id"),
                        rs.getString("username"),
                        rs.getString("email"),
                        rs.getString("role"),
                        rs.getString("phone"),
                        rs.getString("district")
                    );
                }
            }

        } catch (SQLException e) {
            System.err.println("Login Error: " + e.getMessage());
        }

        return null;
    }

    public boolean register(String user, String email, String pass, String role, String phone, String dist) {
        String checkSql = "SELECT * FROM users WHERE username = ? OR email = ?";
        String insertSql = "INSERT INTO users (username, email, password_hash, role, phone, district) VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection conn = DBConnection.getConnection()) {

            try (PreparedStatement checkStmt = conn.prepareStatement(checkSql)) {
                checkStmt.setString(1, user);
                checkStmt.setString(2, email);

                ResultSet rs = checkStmt.executeQuery();
                if (rs.next()) {
                    return false;
                }
            }

            try (PreparedStatement insertStmt = conn.prepareStatement(insertSql)) {
                insertStmt.setString(1, user);
                insertStmt.setString(2, email);
                insertStmt.setString(3, pass);
                insertStmt.setString(4, role);
                insertStmt.setString(5, phone);
                insertStmt.setString(6, dist);

                return insertStmt.executeUpdate() > 0;
            }

        } catch (SQLException e) {
            System.err.println("Registration Error: " + e.getMessage());
            return false;
        }
    }
}