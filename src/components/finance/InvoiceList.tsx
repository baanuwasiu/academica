import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Eye, Download } from "lucide-react";

// Mock invoice data
const mockInvoices = [
  {
    id: "INV-001",
    studentName: "Adebayo Johnson",
    admissionNo: "STU2024001",
    term: "First Term",
    session: "2024/2025",
    amountDue: 45000,
    amountPaid: 45000,
    status: "Paid",
    dueDate: "2024-10-15",
    paidDate: "2024-10-10",
  },
  {
    id: "INV-002",
    studentName: "Chioma Okafor",
    admissionNo: "STU2024002",
    term: "First Term",
    session: "2024/2025",
    amountDue: 45000,
    amountPaid: 20000,
    status: "Partial",
    dueDate: "2024-10-15",
    paidDate: "2024-10-08",
  },
  {
    id: "INV-003",
    studentName: "Ibrahim Yusuf",
    admissionNo: "STU2024003",
    term: "First Term",
    session: "2024/2025",
    amountDue: 45000,
    amountPaid: 0,
    status: "Pending",
    dueDate: "2024-10-15",
    paidDate: null,
  },
  {
    id: "INV-004",
    studentName: "Blessing Nnamdi",
    admissionNo: "STU2024004",
    term: "First Term",
    session: "2024/2025",
    amountDue: 45000,
    amountPaid: 45000,
    status: "Paid",
    dueDate: "2024-10-15",
    paidDate: "2024-10-12",
  },
  {
    id: "INV-005",
    studentName: "Emmanuel Okoro",
    admissionNo: "STU2024005",
    term: "First Term",
    session: "2024/2025",
    amountDue: 45000,
    amountPaid: 0,
    status: "Overdue",
    dueDate: "2024-09-30",
    paidDate: null,
  },
];

export function InvoiceList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredInvoices = mockInvoices.filter((invoice) => {
    const matchesSearch =
      invoice.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.admissionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || invoice.status.toLowerCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      Paid: "default",
      Partial: "secondary",
      Pending: "outline",
      Overdue: "destructive",
    };

    return (
      <Badge variant={variants[status] || "outline"}>
        {status}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const totalDue = filteredInvoices.reduce((sum, inv) => sum + inv.amountDue, 0);
  const totalPaid = filteredInvoices.reduce((sum, inv) => sum + inv.amountPaid, 0);
  const totalPending = totalDue - totalPaid;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Due</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalDue)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatCurrency(totalPaid)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{formatCurrency(totalPending)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by student name, admission no, or invoice ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Invoices Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Admission No</TableHead>
                  <TableHead>Term/Session</TableHead>
                  <TableHead className="text-right">Amount Due</TableHead>
                  <TableHead className="text-right">Amount Paid</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                      No invoices found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{invoice.studentName}</TableCell>
                      <TableCell>{invoice.admissionNo}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{invoice.term}</div>
                          <div className="text-muted-foreground text-xs">{invoice.session}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(invoice.amountDue)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(invoice.amountPaid)}</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(invoice.amountDue - invoice.amountPaid)}
                      </TableCell>
                      <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{new Date(invoice.dueDate).toLocaleDateString()}</div>
                          {invoice.paidDate && (
                            <div className="text-muted-foreground text-xs">
                              Paid: {new Date(invoice.paidDate).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
