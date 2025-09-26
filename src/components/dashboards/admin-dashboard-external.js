"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  DollarSign,
  Users,
  Calendar,
  AlertTriangle,
  TrendingUp,
  UserPlus,
  MapPin,
  FileText,
  Plus,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import "../../styles/admin-dashboard.css";

// Simple cn function for combining class names
function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

// 🔹 Mock data
const kpiData = {
  revenue: { value: "$47,234", change: "+12.5%", trend: "up" },
  activeClients: { value: "324", change: "+8.2%", trend: "up" },
  appointments: { value: "89", change: "-2.1%", trend: "down" },
  inventoryAlerts: { value: "7", change: "+3", trend: "alert" },
};

const monthlyRevenue = [
  { month: "Jan", revenue: 32000, appointments: 145 },
  { month: "Feb", revenue: 28000, appointments: 132 },
  { month: "Mar", revenue: 35000, appointments: 156 },
  { month: "Apr", revenue: 41000, appointments: 178 },
  { month: "May", revenue: 38000, appointments: 165 },
  { month: "Jun", revenue: 47000, appointments: 198 },
];

const topServices = [
  { service: "Botox Injections", revenue: 12500, sessions: 45 },
  { service: "Dermal Fillers", revenue: 9800, sessions: 28 },
  { service: "Hydrafacial", revenue: 7200, sessions: 36 },
  { service: "IV Therapy", revenue: 5900, sessions: 42 },
  { service: "Laser Hair Removal", revenue: 4800, sessions: 24 },
];

const recentAlerts = [
  {
    id: 1,
    type: "inventory",
    message: "Botox stock running low (3 vials remaining)",
    priority: "high",
  },
  {
    id: 2,
    type: "consent",
    message: "5 consent forms expiring this week",
    priority: "medium",
  },
  {
    id: 3,
    type: "appointment",
    message: "12 appointments need confirmation",
    priority: "low",
  },
];

// 🔹 Component
export function AdminDashboard({ onPageChange }) {
  return React.createElement(
    "div",
    { className: "admin-dashboard" },
    
    // Header
    React.createElement(
      "div",
      { className: "dashboard-header" },
      React.createElement(
        "div",
        { className: "dashboard-title-section" },
        React.createElement("h1", null, "Admin Dashboard"),
        React.createElement("p", null, "Welcome back! Here's your business overview.")
      ),
      React.createElement(
        Button,
        {
          onClick: () => onPageChange("appointments/book"),
          className: "dashboard-quick-book"
        },
        React.createElement(Plus, { className: "dashboard-quick-book-icon" }),
        "Quick Book"
      )
    ),

    // KPI Cards
    React.createElement(
      "div",
      { className: "kpi-grid" },
      
      // Revenue Card
      React.createElement(
        Card,
        { className: "kpi-card" },
        React.createElement(
          CardHeader,
          { className: "kpi-card-header" },
          React.createElement(CardTitle, { className: "kpi-card-title" }, "Total Revenue"),
          React.createElement(DollarSign, { className: "kpi-card-icon" })
        ),
        React.createElement(
          CardContent,
          null,
          React.createElement("div", { className: "kpi-card-value" }, kpiData.revenue.value),
          React.createElement(
            "p",
            { className: "kpi-card-change" },
            React.createElement(
              "span",
              { className: cn("kpi-card-trend", kpiData.revenue.trend) },
              React.createElement(TrendingUp, { className: "kpi-card-trend-icon" }),
              kpiData.revenue.change
            ),
            " from last month"
          )
        )
      ),

      // Active Clients Card
      React.createElement(
        Card,
        { className: "kpi-card" },
        React.createElement(
          CardHeader,
          { className: "kpi-card-header" },
          React.createElement(CardTitle, { className: "kpi-card-title" }, "Active Clients"),
          React.createElement(Users, { className: "kpi-card-icon" })
        ),
        React.createElement(
          CardContent,
          null,
          React.createElement("div", { className: "kpi-card-value" }, kpiData.activeClients.value),
          React.createElement(
            "p",
            { className: "kpi-card-change" },
            React.createElement(
              "span",
              { className: "kpi-card-trend up" },
              React.createElement(TrendingUp, { className: "kpi-card-trend-icon" }),
              kpiData.activeClients.change
            ),
            " from last month"
          )
        )
      ),

      // Appointments Card
      React.createElement(
        Card,
        { className: "kpi-card" },
        React.createElement(
          CardHeader,
          { className: "kpi-card-header" },
          React.createElement(CardTitle, { className: "kpi-card-title" }, "Today's Appointments"),
          React.createElement(Calendar, { className: "kpi-card-icon" })
        ),
        React.createElement(
          CardContent,
          null,
          React.createElement("div", { className: "kpi-card-value" }, kpiData.appointments.value),
          React.createElement(
            "p",
            { className: "kpi-card-change" },
            React.createElement(
              "span",
              { className: "kpi-card-trend down" },
              React.createElement(TrendingUp, { className: cn("kpi-card-trend-icon", "rotated") }),
              kpiData.appointments.change
            ),
            " from yesterday"
          )
        )
      ),

      // Inventory Alerts Card
      React.createElement(
        Card,
        { className: "kpi-card" },
        React.createElement(
          CardHeader,
          { className: "kpi-card-header" },
          React.createElement(CardTitle, { className: "kpi-card-title" }, "Inventory Alerts"),
          React.createElement(AlertTriangle, { className: "kpi-card-icon" })
        ),
        React.createElement(
          CardContent,
          null,
          React.createElement("div", { className: cn("kpi-card-value", "alert") }, kpiData.inventoryAlerts.value),
          React.createElement("p", { className: "kpi-card-change" }, "Items need attention")
        )
      )
    ),

    // Charts Grid
    React.createElement(
      "div",
      { className: "charts-grid" },
      
      // Monthly Revenue Chart
      React.createElement(
        Card,
        { className: "chart-card" },
        React.createElement(
          CardHeader,
          { className: "chart-card-header" },
          React.createElement(CardTitle, { className: "chart-card-title" }, "Monthly Revenue"),
          React.createElement(CardDescription, { className: "chart-card-description" }, "Revenue and appointment trends over the last 6 months")
        ),
        React.createElement(
          CardContent,
          null,
          React.createElement(
            ResponsiveContainer,
            { width: "100%", height: 300, className: "chart-container" },
            React.createElement(
              LineChart,
              { data: monthlyRevenue },
              React.createElement(CartesianGrid, { strokeDasharray: "3 3" }),
              React.createElement(XAxis, { dataKey: "month" }),
              React.createElement(YAxis, null),
              React.createElement(Tooltip, { 
                formatter: (value, name) => [
                  name === 'revenue' ? `$${value.toLocaleString()}` : value,
                  name === 'revenue' ? 'Revenue' : 'Appointments'
                ]
              }),
              React.createElement(Line, {
                type: "monotone",
                dataKey: "revenue",
                stroke: "#00A8E8",
                strokeWidth: 2,
                dot: { fill: "#00A8E8" }
              })
            )
          )
        )
      ),

      // Top Services
      React.createElement(
        Card,
        { className: "chart-card" },
        React.createElement(
          CardHeader,
          { className: "chart-card-header" },
          React.createElement(CardTitle, { className: "chart-card-title" }, "Top Services"),
          React.createElement(CardDescription, { className: "chart-card-description" }, "Best performing services this month")
        ),
        React.createElement(
          CardContent,
          { className: "top-services" },
          ...topServices.map((service, index) =>
            React.createElement(
              "div",
              { key: service.service, className: "top-service-item" },
              React.createElement(
                "div",
                { className: "top-service-left" },
                React.createElement(
                  "div",
                  { className: "top-service-rank" },
                  index + 1
                ),
                React.createElement(
                  "div",
                  { className: "top-service-info" },
                  React.createElement("h3", null, service.service),
                  React.createElement("p", null, `${service.sessions} sessions`)
                )
              ),
              React.createElement(
                "div",
                { className: "top-service-revenue" },
                React.createElement("p", null, `$${service.revenue.toLocaleString()}`)
              )
            )
          )
        )
      )
    ),

    // Bottom Grid
    React.createElement(
      "div",
      { className: "charts-grid" },
      
      // Quick Actions
      React.createElement(
        Card,
        { className: "chart-card" },
        React.createElement(
          CardHeader,
          { className: "chart-card-header" },
          React.createElement(CardTitle, { className: "chart-card-title" }, "Quick Actions"),
          React.createElement(CardDescription, { className: "chart-card-description" }, "Common administrative tasks")
        ),
        React.createElement(
          CardContent,
          { className: "quick-actions" },
          React.createElement(
            Button,
            {
              variant: "outline",
              className: "quick-action-button",
              onClick: () => onPageChange('settings/staff')
            },
            React.createElement(UserPlus, { className: "quick-action-icon" }),
            "Add New Staff Member"
          ),
          React.createElement(
            Button,
            {
              variant: "outline",
              className: "quick-action-button",
              onClick: () => onPageChange('settings/business')
            },
            React.createElement(MapPin, { className: "quick-action-icon" }),
            "Manage Locations"
          ),
          React.createElement(
            Button,
            {
              variant: "outline",
              className: "quick-action-button",
              onClick: () => onPageChange('reports/revenue')
            },
            React.createElement(FileText, { className: "quick-action-icon" }),
            "Generate Reports"
          ),
          React.createElement(
            Button,
            {
              variant: "outline",
              className: "quick-action-button",
              onClick: () => onPageChange('inventory/alerts')
            },
            React.createElement(AlertTriangle, { className: "quick-action-icon" }),
            "View Inventory Alerts"
          )
        )
      ),

      // Recent Alerts
      React.createElement(
        Card,
        { className: "chart-card" },
        React.createElement(
          CardHeader,
          { className: "chart-card-header" },
          React.createElement(CardTitle, { className: "chart-card-title" }, "Recent Alerts"),
          React.createElement(CardDescription, { className: "chart-card-description" }, "Items that need your attention")
        ),
        React.createElement(
          CardContent,
          { className: "recent-alerts" },
          ...recentAlerts.map((alert) =>
            React.createElement(
              "div",
              { key: alert.id, className: "alert-item" },
              React.createElement(
                "div",
                { className: cn("alert-indicator", alert.priority) }
              ),
              React.createElement(
                "div",
                { className: "alert-content" },
                React.createElement("p", { className: "alert-message" }, alert.message),
                React.createElement(
                  "div",
                  { className: "alert-meta" },
                  React.createElement(
                    Badge,
                    {
                      variant: alert.priority === 'high' ? 'destructive' :
                              alert.priority === 'medium' ? 'secondary' : 'outline',
                      className: cn("alert-badge", alert.priority)
                    },
                    alert.priority
                  ),
                  React.createElement("span", { className: "alert-type" }, alert.type)
                )
              )
            )
          )
        )
      )
    )
  );
}
