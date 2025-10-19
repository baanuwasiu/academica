import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { Search } from "lucide-react";

// Mock payment data
const mockPayments = [
  {
    id: "PAY-001",
    date: "2024-10-12",
    studentName: "Blessing Nnamdi",
    admissionNo: "STU2024004",
    invoiceId: "INV-004",
    amount: 45000,
    paymentMethod: "Bank Transfer",
    type: "School Fee",
    reference: "REF-20241012-001",
    status: "Confirmed",
  },
  {
    id: "PAY-002",
    date: "2024-10-10",
    studentName: "Adebayo Johnson",
    admissionNo: "STU2024001",
    invoiceId: "INV-001",
    amount: 45000,
    paymentMethod: "Card",
    type: "School Fee",
    reference: "REF-20241010-002",
    status: "Confirmed",
  },
  {
    id: "PAY-003",
    date: "2024-10-08",
    studentName: "Chioma Okafor",
    admissionNo: "STU2024002",
    invoiceId: "INV-002",
    amount: 20000,
    paymentMethod: "Cash",
    type: "School Fee",
    reference: "REF-20241008-003",
    status: "Confirmed",
  },
  {
    id: "PAY-004",
    date: "2024-10-05",
    studentName: "Fatima Abdullahi",
    admissionNo: "STU2024006",
    invoiceId: "INV-006",
    amount: 15000,
    paymentMethod: "Bank Transfer",
    type: "Transport",
    reference: "REF-20241005-004",
    status: "Confirmed",
  },
  {
    id: "PAY-005",
    date: "2024-10-03",
    studentName: "Emeka Okonkwo",
    admissionNo: "STU2024007",
    invoiceId: "INV-007",
    amount: 8000,
    paymentMethod: "Card",
    type: "Uniform",
    reference: "REF-20241003-005",
    status: "Confirmed",
  },
  {
    id: "PAY-006",
    date: "2024-10-01",
    studentName: "Grace Eze",
    admissionNo: "STU2024008",
    invoiceId: "INV-008",
    amount: 25000,
    paymentMethod: "Bank Transfer",
    type: "School Fee",
    reference: "REF-20241001-006",
    status: "Pending",
  },
];

export function PaymentLedger() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch =
      payment.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.admissionNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.reference.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === "all" || payment.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const totalPayments = filteredPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const confirmedPayments = filteredPayments.filter(p => p.status === "Confirmed");
  const pendingPayments = filteredPayments.filter(p => p.status === "Pending");

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredPayments.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {confirmedPayments.length} confirmed, {pendingPayments.length} pending
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatCurrency(totalPayments)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmed Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(confirmedPayments.reduce((sum, p) => sum + p.amount, 0))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Ledger */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Ledger</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by student, payment ID, or reference..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="School Fee">School Fee</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
                <SelectItem value="Uniform">Uniform</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Payments Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Admission No</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                      No payments found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        {new Date(payment.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell>{payment.studentName}</TableCell>
                      <TableCell>{payment.admissionNo}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{payment.type}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(payment.amount)}
                      </TableCell>
                      <TableCell>{payment.paymentMethod}</TableCell>
                      <TableCell className="font-mono text-xs">{payment.reference}</TableCell>
                      <TableCell>
                        <Badge variant={payment.status === "Confirmed" ? "default" : "secondary"}>
                          {payment.status}
                        </Badge>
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
