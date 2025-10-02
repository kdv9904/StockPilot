import Supplier from "../models/Supplier.js";

export const addSupplier= async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        const existingSupplier = await Supplier.findOne({ name });
if (existingSupplier) {
    return res.status(400).json({ success: false, message: "Supplier already exists" });
}

        if (!name || !email || !phone || !address) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        // Assuming you have a Category model defined
        const newSupplier = new Supplier({
            name,
            email,
            phone,
            address,                          
        });
        
        await newSupplier.save();
        return res.status(201).json({ success: true, message: "supplier added successfully"});
    } catch (error) {
        console.error("Error adding supplier:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};   

export const getSupplier = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        return res.status(200).json({ success: true, suppliers });
    } catch (error) {
        console.error("Error fetching suppliers:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
}; 

export const updateSupplier = async(req, res) =>{
    try {
        const { id } = req.params;
        const { name, email, phone, address } = req.body;

        const existingSupplier = await Supplier.findById(id);
        if (!existingSupplier) {
            return res.status(404).json({ success: false, message: "Supplier not found" });
        }
        const updatedSupplier = await Supplier.findByIdAndUpdate(
            id,
            { name, email, phone, address },
            { new: true } // Return the updated document
        );

        return res.status(200).json({ success: true, message: "supplier updated successfully" });
    } catch (error) {
        console.error("Error updating supplier:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const deleteSupplier = async (req, res) => {
    try {
        const { id } = req.params;

        const supplier = await Supplier.findById(id);
        if (!supplier) {
            return res.status(404).json({ success: false, message: "Supplier not found" });
        }

        await Supplier.findByIdAndDelete(id);

        return res.status(200).json({ success: true, message: "Supplier deleted successfully" });
    } catch (error) {
        console.error("Error deleting category:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};
