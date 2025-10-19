import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";
import { InvoiceList } from "@/components/finance/InvoiceList";
import { PaymentLedger } from "@/components/finance/PaymentLedger";
import { InvoiceFormDialog } from "@/components/finance/InvoiceFormDialog";

const Finance = () => {
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Finance Management</h2>
          <p className="text-muted-foreground mt-1">Track fees, payments, expenses, and generate reports</p>
        </div>
        <Button variant="hero" className="gap-2" onClick={() => setIsInvoiceDialogOpen(true)}>
          <Plus className="w-4 h-4" />
          Generate Invoice
        </Button>
      </div>

      <Tabs defaultValue="invoices" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="ledger">Payment Ledger</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-6">
          <InvoiceList />
        </TabsContent>

        <TabsContent value="ledger" className="space-y-6">
          <PaymentLedger />
        </TabsContent>
      </Tabs>

      <InvoiceFormDialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen} />
    </div>
  );
};

export default Finance;
