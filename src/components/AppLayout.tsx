import { useState, type ReactNode } from "react";
import { Eye, MessageSquare } from "lucide-react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import type { AppLayoutMode } from "@/hooks/useAppLayout";

interface AppLayoutProps {
  layout: AppLayoutMode;
  chat: ReactNode;
  workspace: ReactNode;
  /** Mobile only: when set, chat and preview/code become two tabs. */
  mobileTabs?: { chat: string; workspace: string };
}

export function AppLayout({
  layout,
  chat,
  workspace,
  mobileTabs,
}: AppLayoutProps) {
  const [mobileTab, setMobileTab] = useState<"chat" | "workspace">("chat");

  if (layout === "mobile" && mobileTabs) {
    const tabs = [
      { id: "chat" as const, label: mobileTabs.chat, Icon: MessageSquare },
      { id: "workspace" as const, label: mobileTabs.workspace, Icon: Eye },
    ];
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden bg-background"
        data-testid="mobile-layout"
      >
        <div className="relative min-h-0 flex-1">
          <div
            className={mobileTab === "chat" ? "h-full w-full" : "hidden"}
            data-testid="mobile-pane-chat"
          >
            {chat}
          </div>
          <div
            className={mobileTab === "workspace" ? "h-full w-full" : "hidden"}
            data-testid="mobile-pane-workspace"
          >
            {workspace}
          </div>
        </div>
        <nav
          className="flex shrink-0 border-t bg-background"
          aria-label="views"
        >
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMobileTab(id)}
              aria-current={mobileTab === id ? "page" : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-xs ${
                mobileTab === id
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>
      </div>
    );
  }

  if (layout === "mobile") {
    return (
      <div
        className="h-full w-full overflow-hidden bg-background"
        data-testid="mobile-layout"
      >
        {chat}
      </div>
    );
  }

  if (layout === "tablet") {
    return (
      <ResizablePanelGroup
        orientation="vertical"
        className="h-full w-full bg-background"
      >
        <ResizablePanel
          id="project-workspace"
          className="h-full w-full min-h-0 overflow-hidden"
          defaultSize="50%"
          minSize="30%"
          maxSize="70%"
        >
          {workspace}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel
          id="chat-interface"
          className="h-full w-full min-h-0 overflow-hidden"
          defaultSize="50%"
          minSize="30%"
          maxSize="70%"
        >
          {chat}
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  }

  return (
    <ResizablePanelGroup className="h-full w-full bg-background">
      <ResizablePanel
        id="chat-interface"
        className="h-full min-h-0 w-full shrink-0 overflow-hidden md:w-100 md:flex-1"
        defaultSize="30%"
        minSize={360}
        maxSize="50%"
      >
        {chat}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        id="project-workspace"
        className="flex h-full w-full min-w-0 overflow-hidden"
      >
        {workspace}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
