package com.vandhan.models;

public class User {
    private int userId;
    private String username;
    private String email;
    private String role;
    private String phone;
    private String district;

    public User(int userId, String username, String email, String role, String phone, String district) {
        this.userId = userId;
        this.username = username;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.district = district;
    }

    public int getUserId() { return userId; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public String getPhone() { return phone; }
    public String getDistrict() { return district; }

    @Override
    public String toString() {
        return String.format(
            "{\"id\":%d, \"username\":\"%s\", \"email\":\"%s\", \"role\":\"%s\", \"phone\":\"%s\", \"district\":\"%s\"}",
            userId, username, email, role, phone, district
        );
    }
}