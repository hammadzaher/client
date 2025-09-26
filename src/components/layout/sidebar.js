"use client";

import * as React from "react";
import {
  Calendar,
  Users,
  FileText,
  CreditCard,
  Package,
  BarChart3,
  Shield,
  Settings,
  HelpCircle,
  Home,
  Stethoscope,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../auth-context';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';
import "../../styles/layout-sidebar.css";

// Simple cn function for combining class names
function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

// Navigation items configuration
const navigationItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: Home,
    roles: ['admin', 'provider', 'reception', 'client']
  },
  {
    id: 'appointments',
    label: 'Appointments',
    icon: Calendar,
    roles: ['admin', 'provider', 'reception', 'client'],
    children: [
      { id: 'appointments/calendar', label: 'Calendar', icon: Calendar, roles: ['admin', 'provider', 'reception'] },
      { id: 'appointments/book', label: 'Book Appointment', icon: Calendar, roles: ['admin', 'reception', 'client'] },
      { id: 'appointments/list', label: 'All Appointments', icon: Calendar, roles: ['admin', 'provider', 'reception'] }
    ]
  },
  {
    id: 'clients',
    label: 'Clients',
    icon: Users,
    roles: ['admin', 'provider', 'reception'],
    children: [
      { id: 'clients/list', label: 'Client List', icon: Users, roles: ['admin', 'provider', 'reception'] },
      { id: 'clients/add', label: 'Add Client', icon: Users, roles: ['admin', 'reception'] }
    ]
  },
  {
    id: 'treatments',
    label: 'Treatments',
    icon: Stethoscope,
    roles: ['admin', 'provider'],
    children: [
      { id: 'treatments/consents', label: 'Consents', icon: FileText, roles: ['admin', 'provider'] },
      { id: 'treatments/notes', label: 'SOAP Notes', icon: FileText, roles: ['admin', 'provider'] },
      { id: 'treatments/photos', label: 'Before/After', icon: FileText, roles: ['admin', 'provider'] }
    ]
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: CreditCard,
    roles: ['admin', 'reception', 'client'],
    children: [
      { id: 'payments/pos', label: 'Point of Sale', icon: CreditCard, roles: ['admin', 'reception'] },
      { id: 'payments/history', label: 'Payment History', icon: CreditCard, roles: ['admin', 'reception', 'client'] },
      { id: 'payments/packages', label: 'Packages', icon: CreditCard, roles: ['admin', 'reception', 'client'] }
    ]
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Package,
    roles: ['admin', 'provider'],
    children: [
      { id: 'inventory/products', label: 'Products', icon: Package, roles: ['admin', 'provider'] },
      { id: 'inventory/alerts', label: 'Stock Alerts', icon: Package, roles: ['admin', 'provider'] }
    ]
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    roles: ['admin'],
    children: [
      { id: 'reports/revenue', label: 'Revenue', icon: BarChart3, roles: ['admin'] },
      { id: 'reports/clients', label: 'Client Analytics', icon: BarChart3, roles: ['admin'] },
      { id: 'reports/staff', label: 'Staff Performance', icon: BarChart3, roles: ['admin'] }
    ]
  },
  {
    id: 'compliance',
    label: 'Compliance',
    icon: Shield,
    roles: ['admin', 'provider'],
    children: [
      { id: 'compliance/audit', label: 'Audit Log', icon: Shield, roles: ['admin'] },
      { id: 'compliance/alerts', label: 'Compliance Alerts', icon: Shield, roles: ['admin', 'provider'] }
    ]
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    roles: ['admin', 'provider', 'reception', 'client'],
    children: [
      { id: 'settings/profile', label: 'Profile', icon: Settings, roles: ['admin', 'provider', 'reception', 'client'] },
      { id: 'settings/business', label: 'Business', icon: Settings, roles: ['admin'] },
      { id: 'settings/staff', label: 'Staff', icon: Settings, roles: ['admin'] }
    ]
  },
  {
    id: 'support',
    label: 'Support',
    icon: HelpCircle,
    roles: ['admin', 'provider', 'reception', 'client']
  }
];

// Main Sidebar Component
function Sidebar(props) {
  const { currentPage, onPageChange } = props;
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  const filteredNavItems = navigationItems.filter(item => 
    item.roles.includes(user.role)
  );

  return React.createElement(
    "div",
    { className: "layout-sidebar" },
    
    // Header
    React.createElement(
      "div",
      { className: "sidebar-header" },
      React.createElement(
        "div",
        { className: "sidebar-brand" },
        React.createElement(
          "div",
          { className: "sidebar-logo" },
          React.createElement(Sparkles, { className: "sidebar-logo-icon" })
        ),
        React.createElement(
          "div",
          null,
          React.createElement("h1", { className: "sidebar-title" }, "MediSpa"),
          React.createElement("p", { className: "sidebar-subtitle" }, "Management Platform")
        )
      )
    ),

    // User Profile
    React.createElement(
      "div",
      { className: "sidebar-profile" },
      React.createElement(
        "div",
        { className: "sidebar-user" },
        React.createElement(
          Avatar,
          { className: "sidebar-avatar" },
          React.createElement(AvatarImage, { 
            src: user.avatar, 
            alt: user.name 
          }),
          React.createElement(
            AvatarFallback,
            { className: "sidebar-avatar-fallback" },
            user.name.split(' ').map(n => n[0]).join('')
          )
        ),
        React.createElement(
          "div",
          { className: "sidebar-user-info" },
          React.createElement("p", { className: "sidebar-user-name" }, user.name),
          React.createElement("p", { className: "sidebar-user-role" }, user.role)
        )
      )
    ),

    // Navigation
    React.createElement(
      "nav",
      { className: "sidebar-nav" },
      filteredNavItems.map((item) => 
        React.createElement(
          "div",
          { key: item.id },
          React.createElement(
            Button,
            {
              variant: currentPage === item.id ? "default" : "ghost",
              className: cn(
                "sidebar-nav-item",
                currentPage === item.id ? "active" : ""
              ),
              onClick: () => onPageChange(item.id)
            },
            React.createElement(item.icon, { className: "sidebar-nav-icon" }),
            item.label
          ),
          
          item.children && React.createElement(
            "div",
            { className: "sidebar-nav-children" },
            item.children
              .filter(child => child.roles.includes(user.role))
              .map((child) => 
                React.createElement(
                  Button,
                  {
                    key: child.id,
                    variant: currentPage === child.id ? "default" : "ghost",
                    size: "sm",
                    className: cn(
                      "sidebar-nav-child",
                      currentPage === child.id ? "active" : ""
                    ),
                    onClick: () => onPageChange(child.id)
                  },
                  React.createElement(child.icon, { className: "sidebar-nav-child-icon" }),
                  child.label
                )
              )
          )
        )
      )
    ),

    // Footer
    React.createElement(
      "div",
      { className: "sidebar-footer" },
      React.createElement(
        Button,
        {
          variant: "ghost",
          className: "sidebar-logout",
          onClick: logout
        },
        React.createElement(LogOut, { className: "sidebar-logout-icon" }),
        "Sign Out"
      )
    )
  );
}

export { Sidebar };