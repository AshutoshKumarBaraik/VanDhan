package com.vandhan.dao;

import com.vandhan.db.DBConnection;
import com.vandhan.models.Product;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ProductDAO {

    // 1. FETCH ALL PRODUCTS
    public List<Product> getAllProducts() {
        List<Product> products = new ArrayList<>();
        String query = "SELECT product_id, name, category, price, stock_quantity, description, image_url FROM products";

        try (Connection conn = DBConnection.getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(query)) {

            while (rs.next()) {
                products.add(new Product(
                    rs.getInt("product_id"),
                    rs.getString("name"),
                    rs.getString("category"),
                    rs.getDouble("price"),
                    rs.getInt("stock_quantity"),
                    rs.getString("description"),
                    rs.getString("image_url")
                ));
            }
        } catch (SQLException e) {
            System.err.println(">>> [DATABASE ERROR] " + e.getMessage());
        }
        return products;
    }

    // 2. PURCHASE LOGIC (Decrement)
    public boolean purchaseProduct(int productId, int quantity) {
        if (quantity <= 0) return false;

        String sql = "UPDATE products SET stock_quantity = stock_quantity - ? " +
                     "WHERE product_id = ? AND stock_quantity >= ?";
        
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            
            stmt.setInt(1, quantity);
            stmt.setInt(2, productId);
            stmt.setInt(3, quantity);
            
            int rowsUpdated = stmt.executeUpdate();
            return rowsUpdated > 0;
            
        } catch (SQLException e) {
            System.err.println(">>> [PURCHASE ERROR] " + e.getMessage());
            return false;
        }
    }

    // 3. SELLER FEATURE: UPDATE STOCK MANUALLY
    public boolean updateStock(int productId, int newStock) {
        if (newStock < 0) return false;

        String sql = "UPDATE products SET stock_quantity = ? WHERE product_id = ?";
        
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            
            stmt.setInt(1, newStock);
            stmt.setInt(2, productId);
            
            return stmt.executeUpdate() > 0;
            
        } catch (SQLException e) {
            System.err.println(">>> [UPDATE STOCK ERROR] " + e.getMessage());
            return false;
        }
    }

    // 4. ADD NEW PRODUCT
    public boolean addProduct(String name, String category, double price, int stock, String description, String imageUrl) {
        String sql = "INSERT INTO products (name, category, price, stock_quantity, description, image_url) VALUES (?, ?, ?, ?, ?, ?)";
        
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            
            stmt.setString(1, name);
            stmt.setString(2, category);
            stmt.setDouble(3, price);
            stmt.setInt(4, stock);
            stmt.setString(5, description);
            stmt.setString(6, imageUrl);
            
            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println(">>> [INSERT ERROR] " + e.getMessage());
            return false;
        }
    }
}