import { createFileRoute } from "@tanstack/react-router";
import { BacktestPage } from "@/components/terminal/backtest-page";

export const Route = createFileRoute("/backtest")({ component: BacktestPage });
