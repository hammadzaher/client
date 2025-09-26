"use client";

import { useState } from "react";
import { AuthProvider, useAuth } from '../components/auth-context';
import { Login } from "../components/auth/login";
import { Sidebar } from "../components/layout/sidebar";
import { AdminDashboard } from "../components/dashboards/admin-dashboard";
import { ProviderDashboard } from "../components/dashboards/provider-dashboard";
import { ReceptionDashboard } from "../components/dashboards/reception-dashboard";
import { ClientDashboard } from "../components/dashboards/client-dashboard";
import { AppointmentCalendar } from "../components/appointments/appointment-calendar";
import { ClientList } from "../components/clients/client-list";
import { PaymentPOS } from "../components/payments/payment-pos";
import { Toaster } from "../components/ui/sonner";
import '../globals.css';
import styles from './page.module.css';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState("dashboard");

  if (!isAuthenticated) {
    return <Login />;
  }

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    if (currentPage === "dashboard") {
      switch (user?.role) {
        case "admin":
          return <AdminDashboard onPageChange={handlePageChange} />;
        case "provider":
          return <ProviderDashboard onPageChange={handlePageChange} />;
        case "reception":
          return <ReceptionDashboard onPageChange={handlePageChange} />;
        case "client":
          return <ClientDashboard onPageChange={handlePageChange} />;
        default:
          return <AdminDashboard onPageChange={handlePageChange} />;
      }
    }

    switch (currentPage) {
      case "appointments/calendar":
        return <AppointmentCalendar onPageChange={handlePageChange} />;
      case "appointments/book":
        return <AppointmentBookingPlaceholder onPageChange={handlePageChange} />;
      case "appointments/list":
        return <AppointmentListPlaceholder onPageChange={handlePageChange} />;
      case "clients/list":
        return <ClientList onPageChange={handlePageChange} />;
      case "clients/add":
        return <AddClientPlaceholder onPageChange={handlePageChange} />;
      case "treatments/consents":
        return <ConsentFormsPlaceholder onPageChange={handlePageChange} />;
      case "treatments/notes":
        return <SOAPNotesPlaceholder onPageChange={handlePageChange} />;
      case "treatments/photos":
        return <BeforeAfterPhotosPlaceholder onPageChange={handlePageChange} />;
      case "payments/pos":
        return <PaymentPOS onPageChange={handlePageChange} />;
      case "payments/history":
        return <PaymentHistoryPlaceholder onPageChange={handlePageChange} />;
      case "payments/packages":
        return <PackagesPlaceholder onPageChange={handlePageChange} />;
      case "inventory/products":
        return <InventoryProductsPlaceholder onPageChange={handlePageChange} />;
      case "inventory/alerts":
        return <InventoryAlertsPlaceholder onPageChange={handlePageChange} />;
      case "reports/revenue":
        return <RevenueReportsPlaceholder onPageChange={handlePageChange} />;
      case "reports/clients":
        return <ClientAnalyticsPlaceholder onPageChange={handlePageChange} />;
      case "reports/staff":
        return <StaffPerformancePlaceholder onPageChange={handlePageChange} />;
      case "compliance/audit":
        return <AuditLogPlaceholder onPageChange={handlePageChange} />;
      case "compliance/alerts":
        return <ComplianceAlertsPlaceholder onPageChange={handlePageChange} />;
      case "settings/profile":
        return <ProfileSettingsPlaceholder onPageChange={handlePageChange} />;
      case "settings/business":
        return <BusinessSettingsPlaceholder onPageChange={handlePageChange} />;
      case "settings/staff":
        return <StaffManagementPlaceholder onPageChange={handlePageChange} />;
      case "support":
        return <SupportPlaceholder onPageChange={handlePageChange} />;
      default:
        return <AdminDashboard onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className={styles.appContainer}>
      <Sidebar currentPage={currentPage} onPageChange={handlePageChange} />
      <main className={styles.mainArea}>
        <div className={styles.contentPadding}>{renderPage()}</div>
      </main>
      <Toaster />
    </div>
  );
}



function AppointmentBookingPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Book Appointment</h1>
      <p className={styles.placeholderSubtitle}>
        Appointment booking interface will be implemented here
      </p>
      <button
        onClick={() => onPageChange("dashboard")}
        className={styles.backLink}
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}

function AppointmentListPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>All Appointments</h1>
      <p className={styles.placeholderSubtitle}>
        Comprehensive appointment list will be implemented here
      </p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function AddClientPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Add New Client</h1>
      <p className={styles.placeholderSubtitle}>Client registration form will be implemented here</p>
      <button onClick={() => onPageChange("clients/list")} className={styles.backLink}>
        ← Back to Client List
      </button>
    </div>
  );
}

function ConsentFormsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Digital Consent Forms</h1>
      <p className={styles.placeholderSubtitle}>Consent form management will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function SOAPNotesPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>SOAP Notes</h1>
      <p className={styles.placeholderSubtitle}>Treatment documentation system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function BeforeAfterPhotosPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Before/After Photos</h1>
      <p className={styles.placeholderSubtitle}>Photo documentation system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function PaymentHistoryPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Payment History</h1>
      <p className={styles.placeholderSubtitle}>Payment history and receipts will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function PackagesPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Packages & Memberships</h1>
      <p className={styles.placeholderSubtitle}>Package management system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function InventoryProductsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Inventory Products</h1>
      <p className={styles.placeholderSubtitle}>Product inventory management will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function InventoryAlertsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Inventory Alerts</h1>
      <p className={styles.placeholderSubtitle}>Inventory alert system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function RevenueReportsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Revenue Reports</h1>
      <p className={styles.placeholderSubtitle}>Revenue reporting system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function ClientAnalyticsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Client Analytics</h1>
      <p className={styles.placeholderSubtitle}>Client data analytics will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function StaffPerformancePlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Staff Performance</h1>
      <p className={styles.placeholderSubtitle}>Staff performance metrics will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function AuditLogPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Audit Log</h1>
      <p className={styles.placeholderSubtitle}>Audit logs will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function ComplianceAlertsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Compliance Alerts</h1>
      <p className={styles.placeholderSubtitle}>Compliance alert system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function ProfileSettingsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Profile Settings</h1>
      <p className={styles.placeholderSubtitle}>User profile settings will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function BusinessSettingsPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Business Settings</h1>
      <p className={styles.placeholderSubtitle}>Business configuration will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function StaffManagementPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Staff Management</h1>
      <p className={styles.placeholderSubtitle}>Staff management system will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

function SupportPlaceholder({ onPageChange }) {
  return (
    <div className={styles.placeholderContainer}>
      <h1 className={styles.placeholderTitle}>Support</h1>
      <p className={styles.placeholderSubtitle}>Support interface will be implemented here</p>
      <button onClick={() => onPageChange("dashboard")} className={styles.backLink}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default function Page() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
