import Invoice from "../Models/invoice.model.js";
import { v4 as uuidv4 } from "uuid";

export const createInvoice = async (req, res) => {
    try {
        const user = req.user;
        const { invoiceNumber, invoiceDate, dueDate, billFrom, billTo, items, notes, paymentTerms } = req.body;

        // unique invoice number
        const uniqueId = uuidv4().split('-')[0].toUpperCase();
        const finalInvoiceNumber = invoiceNumber || `INV-${uniqueId}`;


        // subtotal calculation
        let subTotal = 0;
        let taxTotal = 0;

        items.forEach((item) => {
            const itemTotal = item.unitPrice * item.quantity;
            subTotal += itemTotal;
            taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;
        })

        const total = subTotal + taxTotal;

        const invoice = new Invoice({
            user,
            invoiceNumber: finalInvoiceNumber,
            invoiceDate,
            dueDate,
            billFrom,
            billTo,
            items,
            notes,
            paymentTerms,
            subTotal,
            taxTotal,
            total
        })

        await invoice.save();

        return res.status(201).json({ success: true, message: 'Invoice is created', invoice })

    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error creating Invoice', error: error.message })
    }
}

// export const createInvoice = async (req, res) => {
//     try {
//         const user = req.user; // from auth middleware
//         const { invoiceNumber, invoiceDate, dueDate, billFrom, billTo, items, notes, paymentTerms } = req.body;

//         // Fetch full user data from DB
//         const foundUser = await User.findById(user._id);

//         if (!foundUser) {
//             return res.status(404).json({ success: false, message: "User not found" });
//         }

//         // ✅ Auto-fill "billFrom" from user profile if available
//         const finalBillFrom = {
//             businessName: foundUser.businessName || (billFrom?.businessName || foundUser.name),
//             email: foundUser.email || (billFrom?.email || "N/A"),
//             address: foundUser.address || (billFrom?.address || "N/A"),
//             phone: foundUser.phone || (billFrom?.phone || "N/A"),
//         };

//         // subtotal & tax calculation
//         let subTotal = 0;
//         let taxTotal = 0;

//         items.forEach((item) => {
//             const itemTotal = item.unitPrice * item.quantity;
//             subTotal += itemTotal;
//             taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;
//         });

//         const total = subTotal + taxTotal;

//         const invoice = new Invoice({
//             user: foundUser._id,
//             invoiceNumber,
//             invoiceDate,
//             dueDate,
//             billFrom: finalBillFrom,
//             billTo,
//             items,
//             notes,
//             paymentTerms,
//             subTotal,
//             taxTotal,
//             total,
//         });

//         await invoice.save();

//         return res.status(201).json({
//             success: true,
//             message: 'Invoice created successfully',
//             invoice,
//         });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: 'Error creating invoice',
//             error: error.message,
//         });
//     }
// };


export const getInvoices = async (req, res) => {
    try {
        const invoices = await Invoice.find().populate("user", "name email");
        return res.status(201).json(invoices);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error fetching invoice', error: error.message })
    }
}

export const getInvoicesById = async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id).populate("user", "name email");
        if (!invoice) {
            return res.status(404).json({ success: false, message: 'Invoices are not found' })
        }
        return res.status(200).json(invoice)
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error fetching invoices', error: error.message })
    }
}

// export const updateInvoices = async (req, res) => {
//     const { invoiceNumber, invoiceDate, dueDate, billFrom, billTo, items, notes, paymentTerms,status } = req.body;

//     let subTotal = 0;
//     let taxTotal = 0;

//     if (items && items.length > 0) {
//         items.forEach((item) => {
//             subTotal += item.unitPrice * item.quantity;
//             taxTotal = ((item.unitPrice * item.quantity) * (item.taxPercent || 0)) / 100;
//         })
//     }

//     const total = subTotal + taxTotal;
//     const updateInvoices=await Invoice.findByIdAndUpdate(
//         req.params.id,
//         {
//             invoiceNumber,
//             invoiceDate,
//             dueDate,
//             billFrom,
//             billTo,
//             items,
//             notes,
//             paymentTerms,
//             status,
//             subTotal,
//             taxTotal,
//             total
//         },{new:true}
//     )

//     if(!updateInvoices){
//         return res.status(400).json({success:false,message:"Invoice not found"})
//     }

//     return res.status(201).json(updateInvoices)
// }

export const updateInvoices = async (req, res) => {
    const { invoiceNumber, invoiceDate, dueDate, billFrom, billTo, items, notes, paymentTerms, status } = req.body;

    try {
        let subTotal = 0;
        let taxTotal = 0;

        if (items && items.length > 0) {
            items.forEach((item) => {
                const itemTotal = item.unitPrice * item.quantity;
                subTotal += itemTotal;
                taxTotal += (itemTotal * (item.taxPercent || 0)) / 100;
            });
        }

        const total = subTotal + taxTotal;

        const updatedInvoice = await Invoice.findByIdAndUpdate(
            req.params.id,
            {
                invoiceNumber,
                invoiceDate,
                dueDate,
                billFrom,
                billTo,
                items,
                notes,
                paymentTerms,
                status,
                subTotal,
                taxTotal,
                total,
            },
            { new: true }
        );

        if (!updatedInvoice) {
            return res.status(404).json({ success: false, message: "Invoice not found" });
        }

        return res.status(200).json({
            success: true,
            message: "Invoice updated successfully",
            invoice: updatedInvoice,
        });
    } catch (error) {
        console.error("Error updating invoice:", error);
        return res.status(500).json({
            success: false,
            message: "Error updating invoice",
            error: error.message,
        });
    }
};


export const deleteInvoices = async (req, res) => {
    const invoices = await Invoice.findByIdAndDelete(req.params.id);
    if (!invoices) {
        return res.status(400).json({ success: false, message: "Invoice not found" });
    }

    return res.status(201).json({ success: true, message: "Invoice is deleted successfully" });
}