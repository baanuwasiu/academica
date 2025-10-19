import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Plus } from "lucide-react";

const Finance = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Finance Management</h2>
          <p className="text-muted-foreground mt-1">Track fees, payments, expenses, and generate reports</p>
        </div>
        <Button variant="hero" className="gap-2">
          <Plus className="w-4 h-4" />
          Record Payment
        </Button>
      </div>

      <Card className="border-2">
        <CardHeader />
        <CardContent>
          <div className="text-center py-12">
            <DollarSign className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Finance Module Coming Soon
            </h3>
            <p className="text-muted-foreground">
              Fee management, payment tracking, expense records, and financial reports in Phase 2
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Finance;
