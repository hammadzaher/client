"use client";
import * as React from 'react';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ChevronLeft, ChevronRight, Calendar, Clock, User, MapPin, Plus, Filter, ChevronDown } from 'lucide-react';
import styles from './appointment-calendar.module.css';

// Mock appointment data
const appointments = [{
  id: '1',
  date: '2025-12-21',
  time: '9:00 AM',
  duration: 45,
  client: {
    name: 'Emma Johnson',
    phone: '(555) 123-4567'
  },
  service: 'Botox Consultation',
  provider: 'Dr. Chen',
  location: 'Downtown Clinic',
  status: 'confirmed',
  color: 'bg-blue-100 border-blue-200 text-blue-800'
}, {
  id: '2',
  date: '2025-12-21',
  time: '10:30 AM',
  duration: 30,
  client: {
    name: 'Sarah Davis',
    phone: '(555) 234-5678'
  },
  service: 'Dermal Filler',
  provider: 'Dr. Chen',
  location: 'Downtown Clinic',
  status: 'in-progress',
  color: 'bg-accent/10 border-accent/20 text-accent'
}, {
  id: '3',
  date: '2025-12-21',
  time: '1:00 PM',
  duration: 60,
  client: {
    name: 'Jessica Martinez',
    phone: '(555) 345-6789'
  },
  service: 'Hydrafacial',
  provider: 'Dr. Johnson',
  location: 'Westside Location',
  status: 'confirmed',
  color: 'bg-secondary/10 border-secondary/20 text-secondary'
}, {
  id: '4',
  date: '2025-12-22',
  time: '11:00 AM',
  duration: 90,
  client: {
    name: 'Amanda Wilson',
    phone: '(555) 456-7890'
  },
  service: 'PRP Treatment',
  provider: 'Dr. Chen',
  location: 'Downtown Clinic',
  status: 'pending',
  color: 'bg-warning/10 border-warning/20 text-warning'
}];
const timeSlots = ['8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM'];
const providers = ['All Providers', 'Dr. Chen', 'Dr. Johnson', 'Dr. Smith'];
const locations = ['All Locations', 'Downtown Clinic', 'Westside Location', 'Northside Branch'];
export function AppointmentCalendar({
  onPageChange
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedProvider, setSelectedProvider] = useState('All Providers');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [view, setView] = useState('day');
  const formatDate = date => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const navigateDate = direction => {
    const newDate = new Date(currentDate);
    if (view === 'day') {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    } else if (view === 'week') {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    } else {
      newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
    }
    setCurrentDate(newDate);
  };
  const getTodaysAppointments = () => {
    const today = currentDate.toISOString().split('T')[0];
    return appointments.filter(apt => apt.date === today);
  };
  const getWeekDates = () => {
    const week = [];
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      week.push(date);
    }
    return week;
  };
  return (
    <div className={styles.calendarContainer}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Appointment Calendar</h1>
          <p className={styles.subtitle}>Manage your appointment schedule</p>
        </div>
        <Button onClick={() => onPageChange('appointments/book')} className={styles.newButton}>
          <Plus className={styles.icon} />
          New Appointment
        </Button>
      </div>
      {/* Filters */}
      <div className={styles.filtersRow}>
        <Select value={selectedProvider} onValueChange={setSelectedProvider}>
          <SelectTrigger className={styles.selectTrigger}>
            <SelectValue />
            <ChevronDown className={styles.selectTriggerIcon} />
          </SelectTrigger>
          <SelectContent className={styles.selectContent}>
            {providers.map((provider) => (
              <SelectItem key={provider} value={provider} className={styles.selectItem}>
                {provider}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
          <SelectTrigger className={styles.selectTrigger}>
            <SelectValue />
            <ChevronDown className={styles.selectTriggerIcon} />
          </SelectTrigger>
          <SelectContent className={styles.selectContent}>
            {locations.map((location) => (
              <SelectItem key={location} value={location} className={styles.selectItem}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" className={styles.outlineButton}>
          <Filter className={styles.icon} />
          More Filters
        </Button>
      </div>
      <Card className={styles.card}>
        <CardHeader>
          <div className={styles.headerRow}>
            <div className={styles.filtersRow}>
              <Button variant="outline" size="sm" onClick={() => navigateDate('prev')} className={styles.outlineButton}>
                <ChevronLeft className={styles.icon} />
              </Button>
              <h2 className={styles.sectionTitle}>{formatDate(currentDate)}</h2>
              <Button variant="outline" size="sm" onClick={() => navigateDate('next')} className={styles.outlineButton}>
                <ChevronRight className={styles.icon} />
              </Button>
            </div>
            <Tabs value={view} onValueChange={setView}>
              <TabsList className={styles.tabsList}>
                <TabsTrigger value="day" className={styles.tabsTrigger}>Day</TabsTrigger>
                <TabsTrigger value="week" className={styles.tabsTrigger}>Week</TabsTrigger>
                <TabsTrigger value="month" className={styles.tabsTrigger}>Month</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={view}>
            <TabsContent value="day" className={styles.sectionSpacing}>
              <div className={styles.dayGrid}>
                {/* Time slots */}
                <div className={styles.daySidebar}>
                  <h3 className={styles.subsectionTitle}>Time Slots</h3>
                  <div className={styles.verticalGapSm}>
                    {timeSlots.map((time) => (
                      <div key={time} className={styles.timeSlot}>
                        {time}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Appointments */}
                <div className={styles.dayContent}>
                  <h3 className={styles.subsectionTitle}>Appointments</h3>
                  <div className={styles.verticalGapMd}>
                    {getTodaysAppointments().map((appointment) => (
                      <div key={appointment.id} className={`${styles.appointmentItem} ${appointment.color}`}>
                        <div className={styles.itemRow}>
                          <div>
                            <div className={styles.appointmentTimeRow}>
                              <Clock className={styles.icon} />
                              <span className={styles.appointmentTimeText}>{appointment.time}</span>
                              <span className={styles.appointmentDuration}>({appointment.duration} min)</span>
                            </div>
                            <div className={styles.appointmentDetails}>
                              <p className={styles.appointmentClientName}>{appointment.client.name}</p>
                              <p className={styles.appointmentService}>{appointment.service}</p>
                              <div className={styles.providerInfo}>
                                <span className={styles.providerInfoItem}>
                                  <User className={styles.icon} />
                                  {appointment.provider}
                                </span>
                                <span className={styles.providerInfoItem}>
                                  <MapPin className={styles.icon} />
                                  {appointment.location}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge variant={
                            appointment.status === 'confirmed' ? 'outline' :
                            appointment.status === 'in-progress' ? 'default' :
                            appointment.status === 'pending' ? 'secondary' : 'outline'
                          } className={
                            appointment.status === 'confirmed' ? 'border-secondary text-secondary' :
                            appointment.status === 'in-progress' ? 'bg-accent text-accent-foreground' :
                            appointment.status === 'pending' ? 'bg-warning/10 text-warning border-warning' : ''
                          }>
                            {appointment.status.replace('-', ' ')}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="week" className={styles.sectionSpacing}>
              <div className={styles.weekGrid}>
                {getWeekDates().map((date, index) => {
                  const dayAppointments = appointments.filter(
                    apt => apt.date === date.toISOString().split('T')[0]
                  );
                  
                  return (
                    <div key={index} className={styles.weekDayCard}>
                      <div className={styles.centerMb3}>
                        <div className={styles.dayHeaderWeekday}>
                          {date.toLocaleDateString('en-US', { weekday: 'short' })}
                        </div>
                        <div className={styles.dayHeaderDate}>
                          {date.getDate()}
                        </div>
                      </div>
                      <div className={styles.dayAppointmentsList}>
                        {dayAppointments.map((appointment) => (
                          <div key={appointment.id} className="p-2 bg-muted rounded text-xs">
                            <div className="font-medium truncate text-foreground">{appointment.time}</div>
                            <div className="truncate text-foreground">{appointment.client.name}</div>
                            <div className="truncate text-muted-foreground">{appointment.service}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="month" className={styles.sectionSpacing}>
              <div className={styles.monthPanel}>
                <Calendar className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground">Month View</h3>
                <p className="text-muted-foreground mb-4">Full month calendar view with all appointments</p>
                <Button variant="outline" className={styles.outlineButton}>
                  Open Full Calendar
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      {/* Quick Stats */}
      <div className={styles.statsGrid}>
        <Card className={styles.card}>
          <CardHeader className={styles.cardHeaderTight}>
            <CardTitle className={styles.cardTitleSm}>Today's Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{getTodaysAppointments().length}</div>
            <p className="text-xs text-muted-foreground">Appointments scheduled</p>
          </CardContent>
        </Card>

        <Card className={styles.card}>
          <CardHeader className={styles.cardHeaderTight}>
            <CardTitle className={styles.cardTitleSm}>Available Slots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">12</div>
            <p className="text-xs text-muted-foreground">Open time slots today</p>
          </CardContent>
        </Card>

        <Card className={styles.card}>
          <CardHeader className={styles.cardHeaderTight}>
            <CardTitle className={styles.cardTitleSm}>Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">68%</div>
            <p className="text-xs text-muted-foreground">Calendar utilization</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}