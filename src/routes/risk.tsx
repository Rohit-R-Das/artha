import { createFileRoute } from "@tanstack/react-router";
import { RiskPage } from "@/components/terminal/risk-page";

export const Route = createFileRoute("/risk")({ component: RiskPage });
