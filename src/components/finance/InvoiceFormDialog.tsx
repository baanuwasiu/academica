import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface InvoiceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InvoiceFormDialog({ open, onOpenChange }: InvoiceFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    studentName: "",
    admissionNo: "",
    term: "",
    session: "2024/2025",
    invoiceType: "",
    amount: "",
    dueDate: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const invoiceId = `INV-${Math.floor(Math.random() * 9000) + 1000}`;
    
    toast.success("Invoice Generated Successfully!", {
      description: `Invoice ${invoiceId} created for ${formData.studentName}`,
    });

    setIsSubmitting(false);
    onOpenChange(false);
    
    // Reset form
    setFormData({
      studentName: "",
      admissionNo: "",
      term: "",
      session: "2024/2025",
      invoiceType: "",
      amount: "",
      dueDate: "",
      description: "",
    });
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generate New Invoice</DialogTitle>
          <DialogDescription>
            Create a new invoice for a student. Fill in all required fields.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Student Name */}
            <div className="space-y-2">
              <Label htmlFor="studentName">Student Name *</Label>
              <Input
                id="studentName"
                placeholder="Enter student name"
                value={formData.studentName}
                onChange={(e) => updateField("studentName", e.target.value)}
                required
              />
            </div>

            {/* Admission Number */}
            <div className="space-y-2">
              <Label htmlFor="admissionNo">Admission Number *</Label>
              <Input
                id="admissionNo"
                placeholder="e.g., STU2024001"
                value={formData.admissionNo}
                onChange={(e) => updateField("admissionNo", e.target.value)}
                required
              />
            </div>

            {/* Term */}
            <div className="space-y-2">
              <Label htmlFor="term">Term *</Label>
              <Select value={formData.term} onValueChange={(value) => updateField("term", value)} required>
                <SelectTrigger id="term">
                  <SelectValue placeholder="Select term" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="First Term">First Term</SelectItem>
                  <SelectItem value="Second Term">Second Term</SelectItem>
                  <SelectItem value="Third Term">Third Term</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Session */}
            <div className="space-y-2">
              <Label htmlFor="session">Session *</Label>
              <Select value={formData.session} onValueChange={(value) => updateField("session", value)} required>
                <SelectTrigger id="session">
                  <SelectValue placeholder="Select session" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024/2025">2024/2025</SelectItem>
                  <SelectItem value="2023/2024">2023/2024</SelectItem>
                  <SelectItem value="2022/2023">2022/2023</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Invoice Type */}
            <div className="space-y-2">
              <Label htmlFor="invoiceType">Invoice Type *</Label>
              <Select value={formData.invoiceType} onValueChange={(value) => updateField("invoiceType", value)} required>
                <SelectTrigger id="invoiceType">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="School Fee">School Fee</SelectItem>
                  <SelectItem value="Transport">Transport Fee</SelectItem>
                  <SelectItem value="Uniform">Uniform</SelectItem>
                  <SelectItem value="Books">Books/Materials</SelectItem>
                  <SelectItem value="Exam">Exam Fee</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₦) *</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => updateField("amount", e.target.value)}
                min="0"
                step="0.01"
                required
              />
            </div>

            {/* Due Date */}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="dueDate">Due Date *</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => updateField("dueDate", e.target.value)}
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Input
                id="description"
                placeholder="Additional notes or details"
                value={formData.description}
                onChange={(e) => updateField("description", e.target.value)}
              />
            </div>
          </div>

          {/* Summary */}
          {formData.amount && (
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <h4 className="font-semibold">Invoice Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Student:</span>
                <span className="font-medium">{formData.studentName || "—"}</span>
                <span className="text-muted-foreground">Type:</span>
                <span className="font-medium">{formData.invoiceType || "—"}</span>
                <span className="text-muted-foreground">Amount:</span>
                <span className="font-bold text-primary">
                  ₦{parseFloat(formData.amount || "0").toLocaleString("en-NG", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Invoice"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
