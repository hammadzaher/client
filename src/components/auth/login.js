"use client";

import { useState } from "react";
import "../../styles/login.css"; // import new css file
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
import { Alert, AlertDescription } from "../ui/alert";
import { useAuth } from "../auth-context";
import { Loader2, Sparkles } from "lucide-react";
import '../../globals.css';

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      await login(email, password);
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    {
      email: "admin@medispa.com",
      role: "Admin Dashboard",
      description: "View KPIs, manage staff, locations",
    },
    {
      email: "provider@medispa.com",
      role: "Provider Dashboard",
      description: "Today's appointments, treatment notes",
    },
    {
      email: "reception@medispa.com",
      role: "Reception Dashboard",
      description: "Book appointments, check-ins",
    },
    {
      email: "client@medispa.com",
      role: "Client Portal",
      description: "My appointments, documents, payments",
    },
  ];

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-header">
          <div className="login-header-logo">
            <div className="login-logo-box">
              <Sparkles className="login-logo-icon" />
            </div>
            <h1 className="login-title">MediSpa</h1>
          </div>
          <p className="login-subtitle">
            Welcome to your wellness management platform
          </p>
        </div>

        {/* Login Form */}
        <Card className="login-card">
          <CardHeader className="login-card-header">
            <CardTitle className="login-card-header-title">Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="login-card-content">
            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-form-field">
                <Label htmlFor="email" className="login-label">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="login-card-input"
                />
              </div>

              <div className="login-form-field">
                <Label htmlFor="password" className="login-label">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="login-card-input"
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Accounts */}
        <Card className="login-card">
          <CardHeader className="login-card-header">
            <CardTitle className="text-lg text-foreground">
              Demo Accounts
            </CardTitle>
            <CardDescription>
              Use these accounts to explore different user roles (password:
              demo123)
            </CardDescription>
          </CardHeader>
          <CardContent className="demo-card-content">
            {demoAccounts.map((account) => (
              <div
                key={account.email}
                onClick={() => {
                  setEmail(account.email);
                  setPassword("demo123");
                }}
              >
                <div className="demo-account-role">
                  {account.role}
                </div>
                <div className="demo-account-email">
                  {account.email}
                </div>
                <div className="demo-account-description">
                  {account.description}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
