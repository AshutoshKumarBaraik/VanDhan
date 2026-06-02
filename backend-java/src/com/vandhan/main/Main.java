package com.vandhan.main;

import com.vandhan.dao.ProductDAO;
import com.vandhan.dao.UserDAO;
import com.vandhan.models.Product;
import com.vandhan.models.User;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.print("{\"error\":\"No command provided\"}");
            return;
        }

        String command = args[0].toLowerCase();

        switch (command) {
            case "products":
            case "getallproducts":
                handleFetchProducts();
                break;

            case "login":
                if (args.length >= 3) {
                    handleLogin(args[1], args[2]);
                } else {
                    System.out.print("{\"error\":\"Login requires username and password\"}");
                }
                break;

            case "register":
                if (args.length >= 7) {
                    handleRegister(args[1], args[2], args[3], args[4], args[5], args[6]);
                } else {
                    System.out.print("{\"error\":\"Missing registration fields\"}");
                }
                break;

            case "add_product":
                if (args.length >= 7) {
                    handleAddProduct(args[1], args[2], args[3], args[4], args[5], args[6]);
                } else {
                    System.out.print("{\"error\":\"Missing product details\"}");
                }
                break;

            case "buy":
                if (args.length >= 3) {
                    handleBuyProduct(args[1], args[2]);
                } else {
                    System.out.print("{\"error\":\"Buy requires ID and Quantity\"}");
                }
                break;

            // --- NEW CASE FOR SELLER STOCK MANAGEMENT ---
            case "update_stock":
                if (args.length >= 3) {
                    handleUpdateStock(args[1], args[2]);
                } else {
                    System.out.print("{\"error\":\"Update stock requires ID and New Stock value\"}");
                }
                break;

            default:
                System.out.print("{\"error\":\"Unknown command: " + command + "\"}");
        }
    }

    private static void handleFetchProducts() {
        ProductDAO dao = new ProductDAO();
        List<Product> items = dao.getAllProducts();
        List<String> jsonParts = new ArrayList<>();
        
        for (Product p : items) {
            String safeName = p.getName().replace("\"", "\\\"");
            String safeCat = p.getCategory().replace("\"", "\\\"");
            String safeDesc = p.getDescription() != null ? p.getDescription().replace("\"", "\\\"") : "Authentic Jharkhand Produce";
            String safeImg = (p.getImageUrl() != null && !p.getImageUrl().isEmpty()) ? p.getImageUrl() : "NONE"; 

            jsonParts.add(String.format(Locale.US,
                "{\"id\":%d, \"name\":\"%s\", \"category\":\"%s\", \"price\":%.2f, \"description\":\"%s\", \"stock\":%d, \"image_url\":\"%s\"}",
                p.getId(), safeName, safeCat, p.getPrice(), safeDesc, p.getStock(), safeImg
            ));
        }
        System.out.print("[" + String.join(",", jsonParts) + "]");
    }

    private static void handleBuyProduct(String idStr, String qtyStr) {
        try {
            int id = Integer.parseInt(idStr);
            int qty = Integer.parseInt(qtyStr);
            ProductDAO pDao = new ProductDAO();
            boolean success = pDao.purchaseProduct(id, qty);
            System.out.print("{\"success\":" + success + "}");
        } catch (Exception e) {
            System.out.print("{\"success\":false, \"error\":\"Invalid format\"}");
        }
    }

    // --- NEW HANDLER FOR SELLER STOCK MANAGEMENT ---
    private static void handleUpdateStock(String idStr, String stockStr) {
        try {
            int id = Integer.parseInt(idStr);
            int newStock = Integer.parseInt(stockStr);
            ProductDAO pDao = new ProductDAO();
            boolean success = pDao.updateStock(id, newStock);
            System.out.print("{\"success\":" + success + "}");
        } catch (Exception e) {
            System.out.print("{\"success\":false, \"error\":\"Invalid format\"}");
        }
    }

    private static void handleLogin(String username, String password) {
        UserDAO dao = new UserDAO();
        User user = dao.login(username, password);
        if (user != null) {
            System.out.print(user.toString());
        } else {
            System.out.print("{\"error\":\"Invalid username or password\"}");
        }
    }

    private static void handleRegister(String user, String email, String pass, String role, String phone, String dist) {
        UserDAO dao = new UserDAO();
        boolean success = dao.register(user, email, pass, role, phone, dist);
        System.out.print("{\"success\":" + success + "}");
    }

    private static void handleAddProduct(String name, String cat, String price, String stock, String desc, String imageUrl) {
        try {
            ProductDAO dao = new ProductDAO();
            boolean success = dao.addProduct(
                name, cat, Double.parseDouble(price), Integer.parseInt(stock), desc, imageUrl
            );
            System.out.print("{\"success\":" + success + "}");
        } catch (Exception e) {
            System.out.print("{\"success\":false, \"error\":\"Data format error\"}");
        }
    }
}