import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FinanceProvider, useFinance } from "@/finance/store";
import { dateLabel, trialBalance } from "@/finance/engine";
import { ReceiptDialog, PaymentDialog, JournalDialog, FeePaymentDialog } from "@/finance/dialogs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, Plus, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import OverviewTab from "./finance/OverviewTab";
import FeesTab from "./finance/FeesTab";
import TransactionsTab from "./finance/TransactionsTab";
import JournalsTab from "./finance/JournalsTab";
import LedgerTab from "./finance/LedgerTab";
import TrialBalanceTab from "./finance/TrialBalanceTab";
import ReportsTab from "./finance/ReportsTab";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "fees", label: "Fees" },
  { key: "transactions", label: "Transactions" },
  { key: "journals", label: "Journals" },
  { key: "ledger", label: "General ledger" },
  { key: "trial-balance", label: "Trial balance" },
  { key: "reports", label: "Reports" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function FinanceShell() {
  const { state, reset } = useFinance();
  const params = useParams<{ tab?: string }>();
  const navigate = useNavigate();
  const active: TabKey = (TABS.find((t) => t.key === params.tab)?.key ?? "overview") as TabKey;

  const [receipt, setReceipt] = useState(false);
  const [payment, setPayment] = useState(false);
  const [journal, setJournal] = useState(false);
  const [feePayment, setFeePayment] = useState(false);

  const tb = trialBalance(state);

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-foreground">Finance</h2>
            <Badge variant="outline" className="gap-1 border-primary/30 text-primary">
              <CheckCircle2 className="h-3 w-3" />
              {tb.balanced ? "Books balanced" : "Check postings"}
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1">
            {state.term.label} · {dateLabel(state.term.start)} to {dateLabel(state.term.end)} · posted to the general ledger
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground"
            title="Reset the demonstration books"
            onClick={() => {
              reset();
              toast.success("Demo books reset");
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setReceipt(true)}>
            <ArrowDownLeft className="h-4 w-4" /> Receipt
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setPayment(true)}>
            <ArrowUpRight className="h-4 w-4" /> Payment
          </Button>
          <Button variant="hero" size="sm" className="gap-2" onClick={() => setJournal(true)}>
            <Plus className="h-4 w-4" /> Journal entry
          </Button>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-border pb-0 min-w-0 w-full">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => navigate(tab.key === "overview" ? "/admin/finance" : `/admin/finance/${tab.key}`)}
            className={`whitespace-nowrap rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              active === tab.key
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {active === "overview" && <OverviewTab onFeePayment={() => setFeePayment(true)} />}
      {active === "fees" && <FeesTab onFeePayment={() => setFeePayment(true)} />}
      {active === "transactions" && <TransactionsTab />}
      {active === "journals" && <JournalsTab />}
      {active === "ledger" && <LedgerTab />}
      {active === "trial-balance" && <TrialBalanceTab />}
      {active === "reports" && <ReportsTab />}

      <ReceiptDialog open={receipt} onOpenChange={setReceipt} />
      <PaymentDialog open={payment} onOpenChange={setPayment} />
      <JournalDialog open={journal} onOpenChange={setJournal} />
      <FeePaymentDialog open={feePayment} onOpenChange={setFeePayment} />
    </div>
  );
}

export default function FinanceModule() {
  return (
    <FinanceProvider>
      <FinanceShell />
    </FinanceProvider>
  );
}
