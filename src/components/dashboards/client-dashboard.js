import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Calendar, FileText, CreditCard, Gift, CheckCircle, Download, Plus, Star } from 'lucide-react';
import '../../styles/client-dashboard.css';

// Mock data for client
const upcomingAppointments = [{
  id: '1',
  date: 'Dec 28, 2025',
  time: '2:00 PM',
  service: 'Botox Touch-up',
  provider: 'Dr. Chen',
  location: 'Downtown Clinic',
  status: 'confirmed'
}, {
  id: '2',
  date: 'Jan 15, 2026',
  time: '10:30 AM',
  service: 'Hydrafacial',
  provider: 'Dr. Johnson',
  location: 'Westside Location',
  status: 'confirmed'
}];
const recentAppointments = [{
  id: '1',
  date: 'Dec 15, 2025',
  service: 'Dermal Filler Consultation',
  provider: 'Dr. Chen',
  status: 'completed',
  rating: 5
}, {
  id: '2',
  date: 'Nov 22, 2025',
  service: 'Hydrafacial + LED',
  provider: 'Dr. Johnson',
  status: 'completed',
  rating: 5
}, {
  id: '3',
  date: 'Oct 18, 2025',
  service: 'Botox Injections',
  provider: 'Dr. Chen',
  status: 'completed',
  rating: 4
}];
const documents = [{
  id: '1',
  name: 'Botox Consent Form',
  date: 'Dec 15, 2025',
  status: 'signed',
  type: 'consent'
}, {
  id: '2',
  name: 'Treatment Summary - Dermal Fillers',
  date: 'Dec 15, 2025',
  status: 'available',
  type: 'summary'
}, {
  id: '3',
  name: 'Pre-Treatment Instructions',
  date: 'Dec 20, 2025',
  status: 'pending',
  type: 'instructions'
}];
const membershipData = {
  plan: 'Premium Wellness Package',
  progress: 60,
  servicesUsed: 6,
  servicesTotal: 10,
  renewalDate: 'Mar 15, 2026',
  savings: '$320'
};
const recentPayments = [{
  id: '1',
  date: 'Dec 15, 2025',
  amount: '$450',
  service: 'Dermal Filler Treatment',
  method: 'Credit Card',
  status: 'paid'
}, {
  id: '2',
  date: 'Nov 22, 2025',
  amount: '$180',
  service: 'Hydrafacial',
  method: 'Credit Card',
  status: 'paid'
}];
export function ClientDashboard({
  onPageChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl font-bold"
  }, "Welcome back, Jessica!"), /*#__PURE__*/React.createElement("p", {
    className: "text-muted-foreground"
  }, "Your wellness journey continues")), /*#__PURE__*/React.createElement(Button, {
    onClick: () => onPageChange('appointments/book')
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "mr-2 h-4 w-4"
  }), "Book Appointment")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Next Appointment"), /*#__PURE__*/React.createElement(Calendar, {
    className: "h-4 w-4 text-muted-foreground"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold"
  }, "Dec 28"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Botox Touch-up at 2:00 PM"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Package Progress"), /*#__PURE__*/React.createElement(Gift, {
    className: "h-4 w-4 text-muted-foreground"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold"
  }, membershipData.servicesUsed, "/", membershipData.servicesTotal), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Services used"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Total Savings"), /*#__PURE__*/React.createElement(CreditCard, {
    className: "h-4 w-4 text-green-600"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-green-600"
  }, membershipData.savings), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "This year"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Pending Documents"), /*#__PURE__*/React.createElement(FileText, {
    className: "h-4 w-4 text-yellow-600"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-yellow-600"
  }, "1"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Needs attention")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Upcoming Appointments"), /*#__PURE__*/React.createElement(CardDescription, null, "Your scheduled treatments")), /*#__PURE__*/React.createElement(CardContent, {
    className: "space-y-4"
  }, upcomingAppointments.map(appointment => /*#__PURE__*/React.createElement("div", {
    key: appointment.id,
    className: "flex items-center justify-between p-4 border rounded-lg"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "font-medium"
  }, appointment.service), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, appointment.date, " at ", appointment.time), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, "with ", appointment.provider), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, appointment.location)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-end space-y-2"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, appointment.status), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline"
  }, "Reschedule")))), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "w-full",
    onClick: () => onPageChange('appointments/book')
  }, "Book New Appointment"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Package Status"), /*#__PURE__*/React.createElement(CardDescription, null, membershipData.plan)), /*#__PURE__*/React.createElement(CardContent, {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm mb-2"
  }, /*#__PURE__*/React.createElement("span", null, "Services Used"), /*#__PURE__*/React.createElement("span", null, membershipData.servicesUsed, " of ", membershipData.servicesTotal)), /*#__PURE__*/React.createElement(Progress, {
    value: membershipData.progress,
    className: "h-2"
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm text-muted-foreground"
  }, "Renewal Date"), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-medium"
  }, membershipData.renewalDate)), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm text-muted-foreground"
  }, "Total Savings"), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-medium text-green-600"
  }, membershipData.savings))), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "w-full",
    onClick: () => onPageChange('payments/packages')
  }, "View Package Details")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Recent Treatments"), /*#__PURE__*/React.createElement(CardDescription, null, "Your treatment history")), /*#__PURE__*/React.createElement(CardContent, {
    className: "space-y-4"
  }, recentAppointments.map(appointment => /*#__PURE__*/React.createElement("div", {
    key: appointment.id,
    className: "flex items-center justify-between p-4 border rounded-lg"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "font-medium"
  }, appointment.service), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, appointment.date), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, "with ", appointment.provider)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, [...Array(5)].map((_, i) => /*#__PURE__*/React.createElement(Star, {
    key: i,
    className: `h-4 w-4 ${i < appointment.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`
  }))), /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-3 w-3 mr-1"
  }), appointment.status)))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "My Documents"), /*#__PURE__*/React.createElement(CardDescription, null, "Consents, summaries, and instructions")), /*#__PURE__*/React.createElement(CardContent, {
    className: "space-y-4"
  }, documents.map(document => /*#__PURE__*/React.createElement("div", {
    key: document.id,
    className: "flex items-center justify-between p-4 border rounded-lg"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "font-medium"
  }, document.name), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, document.date), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground capitalize"
  }, document.type)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: document.status === 'signed' ? 'default' : document.status === 'available' ? 'secondary' : 'outline'
  }, document.status), document.status !== 'pending' && /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline"
  }, /*#__PURE__*/React.createElement(Download, {
    className: "h-3 w-3 mr-1"
  }), "Download")))), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "w-full",
    onClick: () => onPageChange('treatments/consents')
  }, "View All Documents")))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Recent Payments"), /*#__PURE__*/React.createElement(CardDescription, null, "Your payment history and receipts")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, recentPayments.map(payment => /*#__PURE__*/React.createElement("div", {
    key: payment.id,
    className: "flex items-center justify-between p-4 border rounded-lg"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "font-medium"
  }, payment.service), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, payment.date), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, "Paid via ", payment.method)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-medium"
  }, payment.amount), /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-3 w-3 mr-1"
  }), payment.status)), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline"
  }, /*#__PURE__*/React.createElement(Download, {
    className: "h-3 w-3 mr-1"
  }), "Receipt"))))), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "w-full mt-4",
    onClick: () => onPageChange('payments/history')
  }, "View All Payments"))));
}