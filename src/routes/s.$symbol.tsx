import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/terminal/dashboard";

export const Route = createFileRoute("/s/$symbol")({
  component: StockPage,
});

function StockPage() {
  const { symbol } = Route.useParams();
  return <Dashboard initialSymbol={symbol} />;
}
