import Order from "../models/orderModel.js";
import Cart from "../models/cartModel.js";

// Place a new order
export const placeOrder = async (req, res) => {
  try {
    const { address, paymentMethod } = req.body;
    const { id: userId } = req.user;

    if (!address || !paymentMethod) {
      return res.status(400).json({ message: "All fields are required", success: false });
    }

    // Get user's cart
    const cart = await Cart.findOne({ user: userId }).populate("items.menuItem");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty", success: false });
    }

    // Calculate total price
    const totalAmount = cart.items.reduce((total, item) => {
      return total + item.menuItem.price * item.quantity;
    }, 0);

    // Create new order
    const order = await Order.create({
      user: userId,
      items: cart.items.map(i => ({
        menuItem: i.menuItem._id,
        quantity: i.quantity,
        price: i.menuItem.price,
      })),
      totalAmount,
      address,
      paymentMethod,
      status: "Pending",
    });

    // Clear user's cart
    cart.items = [];
    await cart.save();

    res.status(201).json({ message: "Order placed successfully", success: true, order });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

// Get orders of logged-in user
export const getUserOrders = async (req, res) => {
  try {
    const { id: userId } = req.user;

    const orders = await Order.find({ user: userId })
      .populate("items.menuItem", "name price image")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, orders });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

// Get all orders (admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.menuItem", "name price image")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, orders });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

// Update order status (admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found", success: false });
    }

    order.status = status;
    await order.save();

    res.status(200).json({ message: "Order status updated", success: true, order });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};