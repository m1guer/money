"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Frame } from "@/components/ui/frame";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import expenses from "@/data/expenses.json";

type Expense = {
  id: string;
  source: string;
  amount: number;
  datetime: string;
  category: string;
};

const categoryDot: Record<string, string> = {
  Groceries: "bg-emerald-500",
  Rent: "bg-red-500",
  "Food Delivery": "bg-amber-500",
  Electronics: "bg-blue-500",
  Utilities: "bg-muted-foreground/64",
  Streaming: "bg-blue-500",
  Transportation: "bg-muted-foreground/64",
  Clothing: "bg-amber-500",
  Restaurant: "bg-amber-500",
  Healthcare: "bg-red-500",
  Education: "bg-blue-500",
  Insurance: "bg-red-500",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function formatDatetime(datetime: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(datetime));
}

export default function Dashboard() {
  const [search, setSearch] = useState("");

  const filtered = (expenses as Expense[]).filter((expense) => {
    const query = search.toLowerCase();
    return (
      expense.source.toLowerCase().includes(query) ||
      expense.category.toLowerCase().includes(query) ||
      expense.amount.toString().includes(query)
    );
  });

  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Expenses</h1>
          <p className="text-sm text-muted-foreground">
            Track where your money goes.
          </p>
        </div>

        <div className="mb-6">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by source, category, or amount..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <Frame className="w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Source</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No expenses found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell className="font-medium">
                      {expense.source}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full ${categoryDot[expense.category] ?? "bg-muted-foreground/64"}`}
                        />
                        {expense.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(expense.amount)}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatDatetime(expense.datetime)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>Total</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(total)}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {filtered.length} expenses
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Frame>
      </div>
    </div>
  );
}
