package com.vandhan.models;

public class Product {
    private int id;
    private String name;
    private String category;
    private double price;
    private int stock;
    private String description;
    private String imageUrl;

    public Product(int id, String name, String category, double price, int stock, String description, String imageUrl) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
        this.description = description;
        this.imageUrl = imageUrl;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public double getPrice() { return price; }
    public int getStock() { return stock; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public String getLocation() { return description; } 
}