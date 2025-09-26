"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  Search,
  Filter,
  UserPlus,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  MoreHorizontal,
  Eye
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import './client-list-new.css';

// Mock client data
const clients = [
  {
    id: '1',
    name: 'Emma Johnson',
    email: 'emma.johnson@email.com',
    phone: '(555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332b82?w=150&h=150&fit=crop&crop=face',
    age: 34,
    lastVisit: '2025-12-15',
    totalSpend: 2340,
    status: 'active',
    memberSince: '2024-03-15',
    upcomingAppointments: 1,
    treatmentHistory: 8
  },
  {
    id: '2',
    name: 'Sarah Davis',
    email: 'sarah.davis@email.com',
    phone: '(555) 234-5678',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    age: 42,
    lastVisit: '2025-12-10',
    totalSpend: 4280,
    status: 'active',
    memberSince: '2023-11-22',
    upcomingAppointments: 0,
    treatmentHistory: 15
  },
  {
    id: '3',
    name: 'Jessica Martinez',
    email: 'jessica.martinez@email.com',
    phone: '(555) 345-6789',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face',
    age: 28,
    lastVisit: '2025-11-28',
    totalSpend: 1560,
    status: 'active',
    memberSince: '2024-08-10',
    upcomingAppointments: 2,
    treatmentHistory: 6
  },
  {
    id: '4',
    name: 'Amanda Wilson',
    email: 'amanda.wilson@email.com',
    phone: '(555) 456-7890',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    age: 36,
    lastVisit: '2025-10-15',
    totalSpend: 890,
    status: 'inactive',
    memberSince: '2024-01-20',
    upcomingAppointments: 0,
    treatmentHistory: 3
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@email.com',
    phone: '(555) 567-8901',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    age: 31,
    lastVisit: '2025-12-18',
    totalSpend: 3200,
    status: 'active',
    memberSince: '2023-06-12',
    upcomingAppointments: 1,
    treatmentHistory: 12
  },
  {
    id: '6',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '(555) 678-9012',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    age: 39,
    lastVisit: '2025-12-12',
    totalSpend: 1890,
    status: 'active',
    memberSince: '2024-02-28',
    upcomingAppointments: 0,
    treatmentHistory: 7
  }
];

export function ClientListNew({ onPageChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="client-list-new-container">
      <div className="client-list-new-header">
        <div className="client-list-new-title-section">
          <h1 className="client-list-new-title">Client Management</h1>
          <p className="client-list-new-subtitle">Manage your client database and relationships</p>
        </div>
        <Button onClick={() => onPageChange('clients/add')} className="client-list-new-add-button">
          <UserPlus className="client-list-new-add-button-icon" />
          Add Client
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="client-list-new-stats-grid">
        <Card className="client-list-new-stat-card">
          <CardHeader className="client-list-new-stat-header">
            <CardTitle className="client-list-new-stat-title">Total Clients</CardTitle>
            <UserPlus className="client-list-new-stat-icon" />
          </CardHeader>
          <CardContent className="client-list-new-stat-content">
            <div className="client-list-new-stat-value">{clients.length}</div>
            <p className="client-list-new-stat-description">
              +2 new this month
            </p>
          </CardContent>
        </Card>

        <Card className="client-list-new-stat-card">
          <CardHeader className="client-list-new-stat-header">
            <CardTitle className="client-list-new-stat-title">Active Clients</CardTitle>
            <Calendar className="client-list-new-stat-icon accent" />
          </CardHeader>
          <CardContent className="client-list-new-stat-content">
            <div className="client-list-new-stat-value accent">
              {clients.filter(c => c.status === 'active').length}
            </div>
            <p className="client-list-new-stat-description">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card className="client-list-new-stat-card">
          <CardHeader className="client-list-new-stat-header">
            <CardTitle className="client-list-new-stat-title">Avg. Spend</CardTitle>
            <DollarSign className="client-list-new-stat-icon" />
          </CardHeader>
          <CardContent className="client-list-new-stat-content">
            <div className="client-list-new-stat-value">
              {formatCurrency(clients.reduce((sum, c) => sum + c.totalSpend, 0) / clients.length)}
            </div>
            <p className="client-list-new-stat-description">
              Per client
            </p>
          </CardContent>
        </Card>

        <Card className="client-list-new-stat-card">
          <CardHeader className="client-list-new-stat-header">
            <CardTitle className="client-list-new-stat-title">Upcoming Appointments</CardTitle>
            <Calendar className="client-list-new-stat-icon" />
          </CardHeader>
          <CardContent className="client-list-new-stat-content">
            <div className="client-list-new-stat-value">
              {clients.reduce((sum, c) => sum + c.upcomingAppointments, 0)}
            </div>
            <p className="client-list-new-stat-description">
              Scheduled
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="client-list-new-search-card">
        <CardHeader className="client-list-new-search-header">
          <div className="client-list-new-search-controls">
            <div className="client-list-new-search-input-container">
              <Search className="client-list-new-search-icon" />
              <Input
                placeholder="Search clients by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="client-list-new-search-input"
              />
            </div>
            <Button variant="outline" className="client-list-new-filter-button">
              <Filter className="client-list-new-filter-icon" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="client-list-new-table-content">
          <Table className="client-list-new-table">
            <TableHeader className="client-list-new-table-header">
              <TableRow className="client-list-new-table-header-row">
                <TableHead className="client-list-new-table-header-cell">Client</TableHead>
                <TableHead className="client-list-new-table-header-cell">Contact</TableHead>
                <TableHead className="client-list-new-table-header-cell">Last Visit</TableHead>
                <TableHead className="client-list-new-table-header-cell">Total Spend</TableHead>
                <TableHead className="client-list-new-table-header-cell">Status</TableHead>
                <TableHead className="client-list-new-table-header-cell">Treatments</TableHead>
                <TableHead className="client-list-new-table-header-cell text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="client-list-new-table-body">
              {filteredClients.map((client) => (
                <TableRow key={client.id} className="client-list-new-table-row">
                  <TableCell className="client-list-new-table-cell">
                    <div className="client-list-new-client-info">
                      <Avatar className="client-list-new-client-avatar">
                        <AvatarImage src={client.avatar} alt={client.name} />
                        <AvatarFallback>
                          {client.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="client-list-new-client-details">
                        <p className="client-list-new-client-name">{client.name}</p>
                        <p className="client-list-new-client-age">{client.age} years old</p>
                        <p className="client-list-new-client-member-since">
                          Member since {formatDate(client.memberSince)}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="client-list-new-table-cell">
                    <div className="client-list-new-contact-info">
                      <div className="client-list-new-contact-item">
                        <Mail className="client-list-new-contact-icon" />
                        <span>{client.email}</span>
                      </div>
                      <div className="client-list-new-contact-item">
                        <Phone className="client-list-new-contact-icon" />
                        <span>{client.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="client-list-new-table-cell">
                    <div className="text-sm">
                      {formatDate(client.lastVisit)}
                    </div>
                  </TableCell>
                  <TableCell className="client-list-new-table-cell">
                    <div className="font-medium">
                      {formatCurrency(client.totalSpend)}
                    </div>
                  </TableCell>
                  <TableCell className="client-list-new-table-cell">
                    <Badge 
                      variant={client.status === 'active' ? 'default' : 'secondary'}
                      className={`client-list-new-status-badge ${client.status === 'active' ? 'default' : 'secondary'}`}
                    >
                      {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="client-list-new-table-cell">
                    <div className="client-list-new-treatment-info">
                      <div className="client-list-new-treatment-completed">{client.treatmentHistory} completed</div>
                      {client.upcomingAppointments > 0 && (
                        <div className="client-list-new-treatment-upcoming">
                          {client.upcomingAppointments} upcoming
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="client-list-new-table-cell text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="client-list-new-action-button">
                          <MoreHorizontal className="client-list-new-action-icon" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="client-list-new-dropdown-item">
                          <Eye className="client-list-new-dropdown-icon" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="client-list-new-dropdown-item">
                          <Calendar className="client-list-new-dropdown-icon" />
                          Book Appointment
                        </DropdownMenuItem>
                        <DropdownMenuItem className="client-list-new-dropdown-item">
                          <Phone className="client-list-new-dropdown-icon" />
                          Call Client
                        </DropdownMenuItem>
                        <DropdownMenuItem className="client-list-new-dropdown-item">
                          <Mail className="client-list-new-dropdown-icon" />
                          Send Email
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

