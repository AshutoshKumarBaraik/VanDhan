const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");
const multer = require("multer"); 
const fs = require("fs");

const app = express();
const PORT = 5000;

// --- CONFIGURATION FIX ---
// This tells Node exactly where the Java project is, no matter what
const JAVA_PROJECT_ROOT = "C:\\Users\\ashut\\vandhan-project\\backend-java";
const JAVA_CWD = JAVA_PROJECT_ROOT;

// This tells Java exactly where to find the classes and the MySQL library
const JAVA_CMD_BASE = `java -cp "bin;lib/*" com.vandhan.main.Main`;

// AUTO-CREATE UPLOADS FOLDER IF MISSING
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage: storage });

app.use(cors());
app.use(express.json());

// SERVE UPLOADS FOLDER
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Helper to handle special characters
function escapeArg(value) {
    if (value === undefined || value === null) return "";
    return String(value).replace(/"/g, '\\"');
}

// 1. DATABASE HEALTH CHECK
app.get("/", (req, res) => {
    res.send("🌿 Van Dhan Node API is Online...");
});

// 2. USER LOGIN
app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    const cmd = `${JAVA_CMD_BASE} login "${escapeArg(username)}" "${escapeArg(password)}"`;
    exec(cmd, { cwd: JAVA_CWD }, (error, stdout) => {
        if (error) return res.status(500).json({ error: "Java execution failed" });
        try {
            const user = JSON.parse(stdout.trim());
            res.status(user.error ? 401 : 200).json(user);
        } catch (e) {
            res.status(401).json({ error: "Invalid Credentials" });
        }
    });
});

// 3. USER REGISTRATION
app.post("/api/register", (req, res) => {
    const { username, email, password, role, phone, district } = req.body;
    const cmd = `${JAVA_CMD_BASE} register "${escapeArg(username)}" "${escapeArg(email)}" "${escapeArg(password)}" "${escapeArg(role)}" "${escapeArg(phone)}" "${escapeArg(district)}"`;
    exec(cmd, { cwd: JAVA_CWD }, (error, stdout) => {
        if (error) return res.status(500).json({ error: "Registration failed" });
        res.send(stdout.trim());
    });
});

// 4. FETCH ALL PRODUCTS
app.get("/api/products", (req, res) => {
    const cmd = `${JAVA_CMD_BASE} getallproducts`;
    exec(cmd, { cwd: JAVA_CWD }, (error, stdout) => {
        if (error) {
            console.error(">>> [JAVA ERROR]:", error);
            return res.status(500).json({ error: "Failed to load products" });
        }
        try {
            res.json(JSON.parse(stdout.trim()));
        } catch (e) {
            res.json([]);
        }
    });
});

// 5. ADD NEW PRODUCT
app.post("/api/products/add", upload.single("imageFile"), (req, res) => {
    const { name, category, price, stock, description, imageUrl } = req.body;
    
    let finalPath = imageUrl || "NONE";
    if (req.file) {
        finalPath = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const cmd = `${JAVA_CMD_BASE} add_product "${escapeArg(name)}" "${escapeArg(category)}" ${price} ${stock} "${escapeArg(description)}" "${escapeArg(finalPath)}"`;

    exec(cmd, { cwd: JAVA_CWD }, (error, stdout) => {
        if (error) return res.status(500).json({ error: "Java failed to add product" });
        res.send(stdout.trim());
    });
});

// 6. PURCHASE PRODUCT (Customer Buy)
app.post("/api/products/buy", (req, res) => {
    const { productId, quantity } = req.body;
    const cmd = `${JAVA_CMD_BASE} buy ${productId} ${quantity}`;
    exec(cmd, { cwd: JAVA_CWD }, (error, stdout) => {
        if (error) return res.status(500).json({ error: "Purchase failed" });
        res.send(stdout.trim());
    });
});

// --- NEW ROUTE: SELLER UPDATE STOCK ---
app.post("/api/products/update-stock", (req, res) => {
    const { productId, newStock } = req.body;
    const cmd = `${JAVA_CMD_BASE} update_stock ${productId} ${newStock}`;
    
    console.log(">>> [SELLER ACTION] Updating Stock:", cmd);

    exec(cmd, { cwd: JAVA_CWD }, (error, stdout) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ error: "Java failed to update stock" });
        }
        res.send(stdout.trim());
    });
});

app.listen(PORT, () => {
    console.log(`-------------------------------------------`);
    console.log(`🚀 VAN DHAN SERVER: http://localhost:${PORT}`);
    console.log(`📂 JAVA PROJECT ROOT: ${JAVA_CWD}`);
    console.log(`-------------------------------------------`);
});