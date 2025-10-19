import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreditCard, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studentCount: number;
  className: string;
  term: string;
  onPaymentSuccess: () => void;
}

const PRICE_PER_STUDENT = 150; // ₦150 per student

export function PaymentModal({
  open,
  onOpenChange,
  studentCount,
  className,
  term,
  onPaymentSuccess,
}: PaymentModalProps) {
  const totalCharge = studentCount * PRICE_PER_STUDENT;
  const formattedCharge = totalCharge.toLocaleString('en-NG', {
    style: 'currency',
    currency: 'NGN',
  });

  const handleMockPayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      onPaymentSuccess();
      onOpenChange(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Process Results & Generate Ledger
          </DialogTitle>
          <DialogDescription>
            Confirm payment to process results for {className} - {term}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Payment Simulation:</strong> This is a mock payment gateway for demonstration purposes.
            </AlertDescription>
          </Alert>

          <div className="space-y-3 rounded-lg border p-4 bg-muted/30">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Students to Process:</span>
              <span className="font-semibold">{studentCount} students</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Rate per Student:</span>
              <span className="font-medium">₦{PRICE_PER_STUDENT.toLocaleString()}</span>
            </div>

            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="text-base font-semibold">Total Charge:</span>
                <span className="text-2xl font-bold text-primary">{formattedCharge}</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 rounded-lg p-3 text-sm">
            <p className="text-muted-foreground">
              Processing includes result aggregation, grade calculation, and ledger generation for all students.
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            onClick={handleMockPayment}
            className="w-full sm:w-auto"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Pay Now (Mock Success)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
