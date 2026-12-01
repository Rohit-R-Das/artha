import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/terminal/settings-page";

export const Route = createFileRoute("/settings")({ component: SettingsPage });
