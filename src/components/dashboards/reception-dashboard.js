import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Calendar, Plus, CheckCircle, Clock, Phone, User, CalendarDays } from 'lucide-react';

// Mock data
const todaysCheckIns = [{
  id: '1',
  time: '9:00 AM',
  client: {
    name: 'Emma Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332b82?w=150&h=150&fit=crop&crop=face',
    phone: '(555) 123-4567'
  },
  service: 'Botox Consultation',
  provider: 'Dr. Chen',
  status: 'checked-in'
}, {
  id: '2',
  time: '10:30 AM',
  client: {
    name: 'Sarah Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    phone: '(555) 234-5678'
  },
  service: 'Dermal Filler',
  provider: 'Dr. Chen',
  status: 'in-treatment'
}, {
  id: '3',
  time: '1:00 PM',
  client: {
    name: 'Jessica Martinez',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face',
    phone: '(555) 345-6789'
  },
  service: 'Hydrafacial',
  provider: 'Dr. Johnson',
  status: 'waiting'
}, {
  id: '4',
  time: '2:30 PM',
  client: {
    name: 'Amanda Wilson',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    phone: '(555) 456-7890'
  },
  service: 'PRP Treatment',
  provider: 'Dr. Chen',
  status: 'pending'
}];
const upcomingWeek = [{
  day: 'Mon',
  date: '23',
  appointments: 12
}, {
  day: 'Tue',
  date: '24',
  appointments: 15
}, {
  day: 'Wed',
  date: '25',
  appointments: 8
},
// Christmas
{
  day: 'Thu',
  date: '26',
  appointments: 6
}, {
  day: 'Fri',
  date: '27',
  appointments: 14
}, {
  day: 'Sat',
  date: '28',
  appointments: 11
}, {
  day: 'Sun',
  date: '29',
  appointments: 5
}];
const quickStats = {
  todaysAppointments: 4,
  checkedIn: 2,
  waitingRoom: 1,
  completedToday: 8
};
export function ReceptionDashboard({
  onPageChange
}) {
  const [selectedView, setSelectedView] = useState('day');
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl font-bold"
  }, "Reception Dashboard"), /*#__PURE__*/React.createElement("p", {
    className: "text-muted-foreground"
  }, "Saturday, December 21, 2025")), /*#__PURE__*/React.createElement(Button, {
    onClick: () => onPageChange('appointments/book')
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "mr-2 h-4 w-4"
  }), "Book Appointment")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Today's Appointments"), /*#__PURE__*/React.createElement(Calendar, {
    className: "h-4 w-4 text-muted-foreground"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold"
  }, quickStats.todaysAppointments), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Scheduled for today"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Checked In"), /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-green-600"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-green-600"
  }, quickStats.checkedIn), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Clients checked in"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Waiting Room"), /*#__PURE__*/React.createElement(Clock, {
    className: "h-4 w-4 text-yellow-600"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-yellow-600"
  }, quickStats.waitingRoom), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Currently waiting"))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    className: "flex flex-row items-center justify-between space-y-0 pb-2"
  }, /*#__PURE__*/React.createElement(CardTitle, {
    className: "text-sm font-medium"
  }, "Completed Today"), /*#__PURE__*/React.createElement(CheckCircle, {
    className: "h-4 w-4 text-muted-foreground"
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold"
  }, quickStats.completedToday), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-muted-foreground"
  }, "Appointments finished")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-6"
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Calendar Overview"), /*#__PURE__*/React.createElement(CardDescription, null, "Weekly appointment overview")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement(Tabs, {
    value: selectedView,
    onValueChange: setSelectedView
  }, /*#__PURE__*/React.createElement(TabsList, {
    className: "grid w-full grid-cols-3"
  }, /*#__PURE__*/React.createElement(TabsTrigger, {
    value: "day"
  }, "Day"), /*#__PURE__*/React.createElement(TabsTrigger, {
    value: "week"
  }, "Week"), /*#__PURE__*/React.createElement(TabsTrigger, {
    value: "month"
  }, "Month")), /*#__PURE__*/React.createElement(TabsContent, {
    value: "day",
    className: "space-y-4 mt-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center p-8 border-2 border-dashed rounded-lg"
  }, /*#__PURE__*/React.createElement(Calendar, {
    className: "mx-auto h-12 w-12 text-muted-foreground mb-4"
  }), /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-medium"
  }, "Today's Schedule"), /*#__PURE__*/React.createElement("p", {
    className: "text-muted-foreground"
  }, "4 appointments scheduled"), /*#__PURE__*/React.createElement(Button, {
    className: "mt-4",
    onClick: () => onPageChange('appointments/calendar')
  }, "View Calendar"))), /*#__PURE__*/React.createElement(TabsContent, {
    value: "week",
    className: "mt-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-7 gap-2"
  }, upcomingWeek.map(day => /*#__PURE__*/React.createElement("div", {
    key: day.day,
    className: "text-center p-2 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-muted-foreground"
  }, day.day), /*#__PURE__*/React.createElement("div", {
    className: "font-semibold"
  }, day.date), /*#__PURE__*/React.createElement("div", {
    className: "text-xs mt-1"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline",
    className: "text-xs"
  }, day.appointments)))))), /*#__PURE__*/React.createElement(TabsContent, {
    value: "month",
    className: "mt-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center p-8 border-2 border-dashed rounded-lg"
  }, /*#__PURE__*/React.createElement(CalendarDays, {
    className: "mx-auto h-12 w-12 text-muted-foreground mb-4"
  }), /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-medium"
  }, "Month View"), /*#__PURE__*/React.createElement("p", {
    className: "text-muted-foreground"
  }, "Full calendar view"), /*#__PURE__*/React.createElement(Button, {
    className: "mt-4",
    onClick: () => onPageChange('appointments/calendar')
  }, "Open Calendar")))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Today's Check-ins"), /*#__PURE__*/React.createElement(CardDescription, null, "Manage client arrivals and check-ins")), /*#__PURE__*/React.createElement(CardContent, {
    className: "space-y-4"
  }, todaysCheckIns.map(appointment => /*#__PURE__*/React.createElement("div", {
    key: appointment.id,
    className: "flex items-center space-x-4 p-4 border rounded-lg"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center min-w-[60px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-sm"
  }, appointment.time)), /*#__PURE__*/React.createElement(Avatar, {
    className: "h-10 w-10"
  }, /*#__PURE__*/React.createElement(AvatarImage, {
    src: appointment.client.avatar,
    alt: appointment.client.name
  }), /*#__PURE__*/React.createElement(AvatarFallback, null, appointment.client.name.split(' ').map(n => n[0]).join(''))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-w-0"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-medium"
  }, appointment.client.name), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, appointment.service), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted-foreground"
  }, "with ", appointment.provider)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-end space-y-2"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: appointment.status === 'checked-in' ? 'default' : appointment.status === 'in-treatment' ? 'secondary' : appointment.status === 'waiting' ? 'outline' : 'outline'
  }, appointment.status.replace('-', ' ')), appointment.status === 'pending' && /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "outline"
  }, "Check In"))))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Quick Actions"), /*#__PURE__*/React.createElement(CardDescription, null, "Common reception tasks")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "h-20 flex-col space-y-2",
    onClick: () => onPageChange('appointments/book')
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "h-6 w-6"
  }), /*#__PURE__*/React.createElement("span", null, "Book Appointment")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "h-20 flex-col space-y-2",
    onClick: () => onPageChange('clients/add')
  }, /*#__PURE__*/React.createElement(User, {
    className: "h-6 w-6"
  }), /*#__PURE__*/React.createElement("span", null, "Add Client")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "h-20 flex-col space-y-2",
    onClick: () => onPageChange('payments/pos')
  }, /*#__PURE__*/React.createElement(Phone, {
    className: "h-6 w-6"
  }), /*#__PURE__*/React.createElement("span", null, "Process Payment")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    className: "h-20 flex-col space-y-2",
    onClick: () => onPageChange('appointments/list')
  }, /*#__PURE__*/React.createElement(Calendar, {
    className: "h-6 w-6"
  }), /*#__PURE__*/React.createElement("span", null, "View All Appointments"))))));
}