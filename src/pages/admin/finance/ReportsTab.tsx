import { useState } from "react";
import { useFinance } from "@/finance/store";
import {
  balanceSheet,
  classFees,
  incomeStatement,
  money,
  monthlyCash,
} from "@/finance/engine";
import { Money, Panel, PrintButton, PrintHeader, exportCsv } from "@/finance/components";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle2, Download, TriangleAlert } from "lucide-react";

const REPORTS = [
  { key: "ie", label: "Income & expenditure" },
  { key: "bs", label: "Financial position" },
  { key: "fees", label: "Fee collection" },
  { key: "cash", label: "Cash movement" },
] as const;

type ReportKey = (typeof REPORTS)[number]["key"];

export default function ReportsTab() {
  const { state } = useFinance();
  const [report, setReport] = useState<ReportKey>("ie");

  const pl = incomeStatement(state);
  const bs = balanceSheet(state);
  const fees = classFees(state);
  const cash = monthlyCash(state);

  const exportActive = () => {
    if (report === "ie") {
      exportCsv("income-and-expenditure.csv", [
        ...pl.incomeRows.map((r) => ({ section: "Income", account: r.name, amount: r.amount })),
        ...pl.expenseRows.map((r) => ({ section: "Expense", account: r.name, amount: r.amount })),
      ]);
    } else if (report === "bs") {
      exportCsv("financial-position.csv", [
        ...bs.assetRows.map((r) => ({ section: "Asset", account: r.name, amount: r.amount })),
        ...bs.liabilityRows.map((r) => ({ section: "Liability", account: r.name, amount: r.amount })),
        ...bs.equityRows.map((r) => ({ section: "Fund", account: r.name, amount: r.amount })),
      ]);
    } else if (report === "fees") {
      exportCsv("fee-collection.csv", fees.map((r) => ({ class: r.name, pupils: r.students, billed: r.billed, collected: r.collected, outstanding: r.outstanding })));
    } else {
      exportCsv("cash-movement.csv", cash.map((m) => ({ month: m.label, inflow: m.inflow, outflow: m.outflow, net: m.inflow - m.outflow })));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex flex-wrap gap-2">
          {REPORTS.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setReport(r.key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                report === r.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={exportActive}>
            <Download className="h-3.5 w-3.5" /> CSV
          </Button>
          <PrintButton label="Print statement" />
        </div>
      </div>

      <div className="print-sheet">
        <Panel
          title={REPORTS.find((r) => r.key === report)?.label || "Report"}
          subtitle={`${state.term.label} · prepared from the posted general ledger`}
        >
          <div className="p-5">
            <PrintHeader
              term={state.term.label}
              title={REPORTS.find((r) => r.key === report)?.label || "Report"}
              subtitle="Al-Hikmah Academy · Lagos"
            />

            {report === "ie" && (
              <div className="space-y-6">
                <section>
                  <h4 className="mb-2 text-sm font-bold text-foreground">Income</h4>
                  <Table>
                    <TableBody>
                      {pl.incomeRows.map((r) => (
                        <TableRow key={r.code}>
                          <TableCell className="font-mono text-[11px] text-muted-foreground">{r.code}</TableCell>
                          <TableCell>{r.name}</TableCell>
                          <TableCell className="text-right">
                            <Money value={r.amount} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter>
                      <TableRow className="bg-muted/50 font-semibold">
                        <TableCell colSpan={2}>Total income</TableCell>
                        <TableCell className="text-right">
                          <Money value={pl.totalIncome} />
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </section>

                <section>
                  <h4 className="mb-2 text-sm font-bold text-foreground">Expenditure</h4>
                  <Table>
                    <TableBody>
                      {pl.expenseRows.map((r) => (
                        <TableRow key={r.code}>
                          <TableCell className="w-[50px] font-mono text-[11px] text-muted-foreground">{r.code}</TableCell>
                          <TableCell>{r.name}</TableCell>
                          <TableCell className="text-right">
                            <Money value={r.amount} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter>
                      <TableRow className="bg-muted/50 font-semibold">
                        <TableCell colSpan={2}>Total expenditure</TableCell>
                        <TableCell className="text-right">
                          <Money value={pl.totalExpense} />
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </section>

                <div className="flex items-center justify-between rounded-lg bg-primary/5 px-4 py-3">
                  <span className="font-semibold text-foreground">Surplus for the term</span>
                  <span className="text-xl font-bold text-primary">{money(pl.surplus)}</span>
                </div>
              </div>
            )}

            {report === "bs" && (
              <div className="space-y-6">
                <section>
                  <h4 className="mb-2 text-sm font-bold text-foreground">Assets</h4>
                  <Table>
                    <TableBody>
                      {bs.assetRows.map((r) => (
                        <TableRow key={r.code}>
                          <TableCell className="w-[50px] font-mono text-[11px] text-muted-foreground">{r.code}</TableCell>
                          <TableCell>{r.name}</TableCell>
                          <TableCell className="text-right">
                            <Money value={r.amount} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    <TableFooter>
                      <TableRow className="bg-muted/50 font-semibold">
                        <TableCell colSpan={2}>Total assets</TableCell>
                        <TableCell className="text-right">
                          <Money value={bs.assets} />
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </section>

                <div className="grid gap-6 md:grid-cols-2">
                  <section>
                    <h4 className="mb-2 text-sm font-bold text-foreground">Liabilities</h4>
                    <Table>
                      <TableBody>
                        {bs.liabilityRows.map((r) => (
                          <TableRow key={r.code}>
                            <TableCell>{r.name}</TableCell>
                            <TableCell className="text-right">
                              <Money value={r.amount} />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                      <TableFooter>
                        <TableRow className="bg-muted/50 font-semibold">
                          <TableCell>Total liabilities</TableCell>
                          <TableCell className="text-right">
                            <Money value={bs.liabilities} />
                          </TableCell>
                        </TableRow>
                      </TableFooter>
                    </Table>
                  </section>

                  <section>
                    <h4 className="mb-2 text-sm font-bold text-foreground">Funds</h4>
                    <Table>
                      <TableBody>
                        {bs.equityRows.map((r) => (
                          <TableRow key={r.code}>
                            <TableCell>{r.name}</TableCell>
                            <TableCell className="text-right">
                              <Money value={r.amount} />
                            </TableCell>
                          </TableRow>
                        ))}
                        <TableRow>
                          <TableCell>Surplus for the term</TableCell>
                          <TableCell className="text-right">
                            <Money value={bs.surplus} />
                          </TableCell>
                        </TableRow>
                      </TableBody>
                      <TableFooter>
                        <TableRow className="bg-muted/50 font-semibold">
                          <TableCell>Total funds</TableCell>
                          <TableCell className="text-right">
                            <Money value={bs.equity + bs.surplus} />
                          </TableCell>
                        </TableRow>
                      </TableFooter>
                    </Table>
                  </section>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Liabilities and funds </span>
                    <span className="font-bold text-foreground">{money(bs.total)}</span>
                  </div>
                  {bs.balanced ? (
                    <Badge variant="default" className="gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Assets equal liabilities and funds
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="gap-1">
                      <TriangleAlert className="h-3 w-3" /> Difference {money(bs.difference)}
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {report === "fees" && (
              <div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class</TableHead>
                      <TableHead className="text-right">Pupils</TableHead>
                      <TableHead className="text-right">Billed</TableHead>
                      <TableHead className="text-right">Collected</TableHead>
                      <TableHead className="text-right">Outstanding</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fees.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-medium">{r.name}</TableCell>
                        <TableCell className="text-right text-muted-foreground">{r.students}</TableCell>
                        <TableCell className="text-right">
                          <Money value={r.billed} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Money value={r.collected} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Money value={r.outstanding} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                  <TableFooter>
                    <TableRow className="bg-muted/50 font-semibold">
                      <TableCell>Total</TableCell>
                      <TableCell className="text-right">{fees.reduce((s, r) => s + r.students, 0)}</TableCell>
                      <TableCell className="text-right">
                        <Money value={fees.reduce((s, r) => s + r.billed, 0)} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Money value={fees.reduce((s, r) => s + r.collected, 0)} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Money value={fees.reduce((s, r) => s + r.outstanding, 0)} />
                      </TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
                <p className="mt-3 text-xs text-muted-foreground">
                  Billed at {money(45000)} per pupil per term. Balances carry forward and appear on the parent portal.
                </p>
              </div>
            )}

            {report === "cash" && (
              <div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead className="text-right">Received</TableHead>
                      <TableHead className="text-right">Paid out</TableHead>
                      <TableHead className="text-right">Net movement</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cash.map((m) => (
                      <TableRow key={m.key}>
                        <TableCell className="font-medium">{m.label}</TableCell>
                        <TableCell className="text-right">
                          <Money value={m.inflow} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Money value={m.outflow} />
                        </TableCell>
                        <TableCell className={`text-right font-semibold ${m.inflow - m.outflow < 0 ? "text-destructive" : "text-primary"}`}>
                          <Money value={m.inflow - m.outflow} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                  <TableFooter>
                    <TableRow className="bg-muted/50 font-semibold">
                      <TableCell>Total</TableCell>
                      <TableCell className="text-right">
                        <Money value={cash.reduce((s, m) => s + m.inflow, 0)} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Money value={cash.reduce((s, m) => s + m.outflow, 0)} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Money value={cash.reduce((s, m) => s + m.inflow - m.outflow, 0)} />
                      </TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
                <p className="mt-3 text-xs text-muted-foreground">
                  Cash movement only. Journals such as fee billing and depreciation do not move money.
                </p>
              </div>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}
