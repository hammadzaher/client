"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,  
} from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  CreditCard,
  Plus,
  Minus,
  Trash2,
  Calculator,
  Receipt,
  User,
  Clock,
} from "lucide-react";
import "./payment-pos.css";

// Mock services and products
const services = [
  { id: "1", name: "Botox Injections", price: 450, category: "Injectable", duration: 45 },
  { id: "2", name: "Dermal Fillers - Lip", price: 380, category: "Injectable", duration: 30 },
  { id: "3", name: "Dermal Fillers - Cheek", price: 520, category: "Injectable", duration: 45 },
  { id: "4", name: "Hydrafacial", price: 180, category: "Facial", duration: 60 },
  { id: "5", name: "Hydrafacial + LED", price: 220, category: "Facial", duration: 75 },
  { id: "6", name: "PRP Microneedling", price: 320, category: "Treatment", duration: 90 },
  { id: "7", name: "Chemical Peel", price: 150, category: "Treatment", duration: 45 },
  { id: "8", name: "IV Therapy - Hydration", price: 120, category: "Wellness", duration: 30 },
  { id: "9", name: "IV Therapy - Beauty", price: 180, category: "Wellness", duration: 45 },
];

const products = [
  { id: "1", name: "Vitamin C Serum", price: 85, category: "Skincare" },
  { id: "2", name: "Retinol Cream", price: 120, category: "Skincare" },
  { id: "3", name: "Sunscreen SPF 50", price: 45, category: "Skincare" },
  { id: "4", name: "Lip Balm - Recovery", price: 25, category: "Recovery" },
  { id: "5", name: "Face Mask Set", price: 60, category: "Treatment" },
];

export function PaymentPOS({ onPageChange }) {
  const [cart, setCart] = useState([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [discountType, setDiscountType] = useState("none");
  const [discountValue, setDiscountValue] = useState(0);
  const [tipAmount, setTipAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const addToCart = (item, type) => {
    setCart((prev) => {
      const existing = prev.find(
        (cartItem) => cartItem.id === item.id && cartItem.type === type
      );
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id && cartItem.type === type
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1, type }];
    });
  };

  const removeFromCart = (id, type) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.type === type)));
  };

  const updateQuantity = (id, type, change) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.type === type) {
            const newQuantity = Math.max(0, item.quantity + change);
            return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount =
    discountType === "percentage"
      ? (subtotal * discountValue) / 100
      : discountType === "amount"
      ? discountValue
      : 0;
  const taxRate = 0.0875; // 8.75% tax
  const taxAmount = (subtotal - discountAmount) * taxRate;
  const total = subtotal - discountAmount + taxAmount + tipAmount;

  const handleCheckout = () => {
    alert("Payment processed successfully!");
    setCart([]);
    setSelectedClient("");
    setDiscountType("none");
    setDiscountValue(0);
    setTipAmount(0);
  };

  return (
    <div className="payment-pos-container">
      {/* Header */}
      <div className="payment-pos-header">
        <div className="payment-pos-title-section">
          <h1 className="payment-pos-title">Point of Sale</h1>
          <p className="payment-pos-subtitle">Process payments and manage transactions</p>
        </div>
        <div className="payment-pos-header-buttons">
          <Button
            variant="outline"
            className="payment-pos-header-button"
          >
            <Receipt className="payment-pos-header-button-icon" /> View Receipts
          </Button>
          <Button
            variant="outline"
            className="payment-pos-header-button"
          >
            <Clock className="payment-pos-header-button-icon" /> Transaction History
          </Button>
        </div>
      </div>

      <div className="payment-pos-main-grid">
        {/* Services & Products */}
        <div className="payment-pos-services-section">
          <Card className="payment-pos-services-card">
            <CardHeader className="payment-pos-services-header">
              <CardTitle className="payment-pos-services-title">Services & Products</CardTitle>
              <CardDescription className="payment-pos-services-description">Select items to add to the transaction</CardDescription>
            </CardHeader>
            <CardContent className="payment-pos-services-content">
              <Tabs defaultValue="services">
                <TabsList className="payment-pos-tabs-list">
                  <TabsTrigger
                    value="services"
                    className="payment-pos-tabs-trigger"
                  >
                    Services
                  </TabsTrigger>
                  <TabsTrigger
                    value="products"
                    className="payment-pos-tabs-trigger"
                  >
                    Products
                  </TabsTrigger>
                </TabsList>

                {/* Services */}
                <TabsContent value="services" className="payment-pos-tabs-content">
                  <div className="payment-pos-items-grid">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className="payment-pos-item-card"
                      >
                        <div className="payment-pos-item-header">
                          <div className="payment-pos-item-details">
                            <h3 className="payment-pos-item-name">{service.name}</h3>
                            <p className="payment-pos-item-category">{service.category}</p>
                            <p className="payment-pos-item-duration">
                              {service.duration} minutes
                            </p>
                            <p className="payment-pos-item-price">
                              ${service.price}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => addToCart(service, "service")}
                            className="payment-pos-add-button"
                          >
                            <Plus className="payment-pos-add-button-icon" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                {/* Products */}
                <TabsContent value="products" className="payment-pos-tabs-content">
                  <div className="payment-pos-items-grid">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="payment-pos-item-card"
                      >
                        <div className="payment-pos-item-header">
                          <div className="payment-pos-item-details">
                            <h3 className="payment-pos-item-name">{product.name}</h3>
                            <p className="payment-pos-item-category">{product.category}</p>
                            <p className="payment-pos-item-price">
                              ${product.price}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => addToCart(product, "product")}
                            className="payment-pos-add-button"
                          >
                            <Plus className="payment-pos-add-button-icon" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="payment-pos-sidebar">
          {/* Client Information */}
          <Card className="payment-pos-client-card">
            <CardHeader className="payment-pos-client-header">
              <CardTitle className="payment-pos-client-title">Client Information</CardTitle>
            </CardHeader>
            <CardContent className="payment-pos-client-content">
              <div className="payment-pos-client-form">
                <div className="payment-pos-form-group">
                  <Label className="payment-pos-label">Select Client</  Label>
                  <Select value={selectedClient} onValueChange={setSelectedClient}>
                    <SelectTrigger className="payment-pos-select-trigger">
                      <SelectValue placeholder="Choose client..." />
                    </SelectTrigger>
                    <SelectContent className="payment-pos-select-content">
                      <SelectItem value="emma" className="payment-pos-select-item">Emma Johnson</SelectItem>
                      <SelectItem value="sarah" className="payment-pos-select-item">Sarah Davis</SelectItem>
                      <SelectItem value="jessica" className="payment-pos-select-item">Jessica Martinez</SelectItem>
                      <SelectItem value="amanda" className="payment-pos-select-item">Amanda Wilson</SelectItem>
                      <SelectItem value="walk-in" className="payment-pos-select-item">Walk-in Client</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="outline" size="sm" className="payment-pos-add-client-button">
                  <User className="payment-pos-add-client-icon" /> Add New Client
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Transaction Items */}
          <Card className="payment-pos-transaction-card">
            <CardHeader className="payment-pos-transaction-header">
              <CardTitle className="payment-pos-transaction-title">Transaction Items</CardTitle>
            </CardHeader>
            <CardContent className="payment-pos-transaction-content">
              <div className="payment-pos-transaction-form">
                {cart.length === 0 ? (
                  <div className="payment-pos-empty-cart">
                    <Calculator className="payment-pos-empty-cart-icon" />
                    <p className="payment-pos-empty-cart-text">No items in cart</p>
                    <p className="payment-pos-empty-cart-subtext">Add services or products to begin</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.id}-${item.type}`}
                      className="payment-pos-cart-item"
                    >
                      <div className="payment-pos-cart-item-details">
                        <p className="payment-pos-cart-item-name">{item.name}</p>
                        <div className="payment-pos-cart-item-meta">
                          <Badge variant="outline" className="payment-pos-cart-item-badge">
                            {item.type}
                          </Badge>
                          <span className="payment-pos-cart-item-price">
                            ${item.price} each
                          </span>
                        </div>
                      </div>
                      <div className="payment-pos-cart-item-controls">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.type, -1)}
                          className="payment-pos-quantity-button"
                        >
                          <Minus className="payment-pos-quantity-button-icon" />
                        </Button>
                        <span className="payment-pos-quantity-display">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.type, 1)}
                          className="payment-pos-quantity-button"
                        >
                          <Plus className="payment-pos-quantity-button-icon" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeFromCart(item.id, item.type)}
                          className="payment-pos-remove-button"
                        >
                          <Trash2 className="payment-pos-remove-button-icon" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Adjustments */}
          {cart.length > 0 && (
            <Card className="payment-pos-adjustments-card">
              <CardHeader className="payment-pos-adjustments-header">
                <CardTitle className="payment-pos-adjustments-title">Adjustments</CardTitle>
              </CardHeader>
              <CardContent className="payment-pos-adjustments-content">
                <div className="payment-pos-adjustment-group">
                  <Label className="payment-pos-label">Discount</Label>
                  <div className="payment-pos-adjustment-controls">
                    <Select
                      value={discountType}
                      onValueChange={(value) => setDiscountType(value)}
                    >
                      <SelectTrigger className="payment-pos-discount-select">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="percentage">%</SelectItem>
                        <SelectItem value="amount">$</SelectItem>
                      </SelectContent>
                    </Select>
                    {discountType !== "none" && (
                      <Input
                        type="number"
                        placeholder="0"
                        value={discountValue}
                        onChange={(e) => setDiscountValue(Number(e.target.value))}
                        className="payment-pos-discount-input"
                      />
                    )}
                  </div>
                </div>

                <div className="payment-pos-adjustment-group">
                  <Label className="payment-pos-label">Tip Amount</Label>
                  <div className="payment-pos-tip-controls">
                    <Input
                      type="number"
                      placeholder="0"
                      value={tipAmount}
                      onChange={(e) => setTipAmount(Number(e.target.value))}
                      className="payment-pos-tip-input"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTipAmount(subtotal * 0.18)}
                      className="payment-pos-tip-button"
                    >
                      18%
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTipAmount(subtotal * 0.2)}
                      className="payment-pos-tip-button"
                    >
                      20%
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Summary */}
          {cart.length > 0 && (
            <Card className="payment-pos-summary-card">
              <CardHeader className="payment-pos-summary-header">
                <CardTitle className="payment-pos-summary-title">Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="payment-pos-summary-content">
                <div className="payment-pos-summary-line-items">
                  <div className="payment-pos-summary-line">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="payment-pos-summary-line payment-pos-summary-discount">
                      <span>Discount:</span>
                      <span>- ${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="payment-pos-summary-line">
                    <span>Tax (8.75%):</span>
                    <span>${taxAmount.toFixed(2)}</span>
                  </div>
                  {tipAmount > 0 && (
                    <div className="payment-pos-summary-line">
                      <span>Tip:</span>
                      <span>${tipAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <Separator className="payment-pos-summary-separator" />
                  <div className="payment-pos-summary-total">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="payment-pos-payment-method-group">
                  <Label className="payment-pos-label">Payment Method</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger className="payment-pos-payment-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="gift-card">Gift Card</SelectItem>
                      <SelectItem value="package">Package Credit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  className="payment-pos-checkout-button"
                  size="lg"
                  onClick={handleCheckout}
                  disabled={!selectedClient}
                >
                  <CreditCard className="payment-pos-checkout-icon" /> Process Payment
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
