import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SellerInventory({ sellerId, refreshTrigger }) {
    const [myProducts, setMyProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMyProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            // Logic: In a real app, products would have a seller_id column.
            // For now, we show all, but you can filter if you add that column.
            setMyProducts(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchMyProducts();
    }, [refreshTrigger]);

    const handleStockUpdate = async (id, currentStock, delta) => {
        const newStock = Math.max(0, currentStock + delta);
        try {
            const res = await axios.post('http://localhost:5000/api/products/update-stock', {
                productId: id,
                newStock: newStock
            });
            if (res.data.success) {
                fetchMyProducts(); // Refresh list
            }
        } catch (err) {
            alert("Update Failed");
        }
    };

    if (loading) return <p>Loading Inventory...</p>;

    return (
        <div className="seller-inventory-wrapper">
            <h3 className="luxury-form-title" style={{marginTop: '60px'}}>MANAGE EXISTING HARVEST</h3>
            <div className="inventory-table-container">
                <table className="luxury-inventory-table">
                    <thead>
                        <tr>
                            <th>PRODUCT</th>
                            <th>CATEGORY</th>
                            <th>CURRENT STOCK</th>
                            <th>PRICE</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myProducts.map(p => (
                            <tr key={p.id}>
                                <td className="prod-name-cell">{p.name.toUpperCase()}</td>
                                <td>{p.category}</td>
                                <td className={`stock-cell ${p.stock < 10 ? 'low-stock' : ''}`}>
                                    {p.stock} units
                                </td>
                                <td>₹{p.price}</td>
                                <td>
                                    <div className="inventory-actions">
                                        <button onClick={() => handleStockUpdate(p.id, p.stock, 5)}>+5</button>
                                        <button onClick={() => handleStockUpdate(p.id, p.stock, -5)}>−</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default SellerInventory;