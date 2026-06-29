"use client";
import React, { useState } from 'react';
import { Button } from './Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './Card';
import { Badge } from './Badge';
import { Modal } from './Modal';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from './Table';
import { EmptyState } from './EmptyState';
import { Skeleton } from './Skeleton';
import { Breadcrumb } from './Breadcrumb';
import { SearchBar } from './SearchBar';
import { NotificationDropdown } from './NotificationDropdown';
import { ProfileDropdown } from './ProfileDropdown';
import { ThemeToggle } from './ThemeToggle';
import { Sparkles, Building2, Layers } from 'lucide-react';

export default function ComponentShowcase() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-12">
      <div>
        <span className="px-3 py-1 bg-purple-50 text-purple-700 font-bold text-xs rounded-full border border-purple-200">
          Modular Primitive Library & Design System
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">Reusable Design System Primitives</h1>
        <p className="text-xs text-slate-500 mt-1">Standalone, fully reusable UI components matching shadcn standards.</p>
      </div>

      {/* 1. Buttons & Badges */}
      <Card>
        <CardHeader>
          <CardTitle>1. Reusable Buttons & Badges</CardTitle>
          <CardDescription>Configurable variants, sizes, and elevation states.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3 items-center">
            <Button variant="default">Primary Button</Button>
            <Button variant="secondary">Secondary Dark</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="destructive">Destructive Action</Button>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge variant="default">Default Blue</Badge>
            <Badge variant="success">Verified Active</Badge>
            <Badge variant="warning">Pending Audit</Badge>
            <Badge variant="danger">Critical Risk</Badge>
            <Badge variant="purple">Platinum Partner</Badge>
          </div>
        </CardContent>
      </Card>

      {/* 2. Modal Trigger & Breadcrumb */}
      <Card>
        <CardHeader>
          <CardTitle>2. Modal Dialog & Breadcrumbs</CardTitle>
          <CardDescription>Overlays with backdrop blur and accessible navigation paths.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Breadcrumb items={['Enterprise', 'Logistics', 'Compliance Portal']} />
          <div>
            <Button onClick={() => setModalOpen(true)} variant="outline">Open Modal Dialog Demo</Button>
          </div>
        </CardContent>
      </Card>

      {/* 3. Reusable Table */}
      <Card>
        <CardHeader>
          <CardTitle>3. Modular Data Table Primitive</CardTitle>
          <CardDescription>Clean table structure for enterprise datasets.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor ID</TableHead>
                <TableHead>Company Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono text-blue-600 font-bold">SUP-101</TableCell>
                <TableCell className="font-bold text-slate-900">AeroTech Components</TableCell>
                <TableCell>Hardware Sourcing</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-blue-600 font-bold">SUP-102</TableCell>
                <TableCell className="font-bold text-slate-900">Nexus Electronics</TableCell>
                <TableCell>Microchips</TableCell>
                <TableCell><Badge variant="warning">Pending</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 4. Empty State & Loading Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EmptyState 
          title="No Active Orders" 
          description="There are currently no dispatch orders matching this supplier profile."
          actionLabel="Refresh Data"
          onAction={() => alert('Refreshing...')}
        />
        <Card>
          <CardHeader>
            <CardTitle>Loading Skeleton Primitive</CardTitle>
            <CardDescription>Animated placeholders during data fetching.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
            <Skeleton className="h-10 w-1/3 mt-4" />
          </CardContent>
        </Card>
      </div>

      {/* Modal Instance */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Modal Primitive Demonstration">
        <p className="text-xs text-slate-600 mb-4 leading-relaxed">
          This is a reusable modal component styled with subtle backdrop blur, accessible close actions, and crisp rounded corners.
        </p>
        <div className="flex justify-end">
          <Button onClick={() => setModalOpen(false)} size="sm">Close Dialog</Button>
        </div>
      </Modal>
    </div>
  );
}
