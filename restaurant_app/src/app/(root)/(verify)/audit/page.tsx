import React from "react";
import { FileSearch, Clock } from "lucide-react";

export default function Page() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center text-center p-6">
        <div className="relative mb-4">
          <FileSearch className="w-16 h-16 text-primary opacity-80" />
          <Clock className="w-6 h-6 text-primary absolute -bottom-2 -right-2 animate-pulse" />
        </div>

        <h1 className="text-2xl font-bold">Audit Logs</h1>
        <p className="mt-2 text-muted-foreground max-w-sm">
          A complete trail of actions, security events, and system activities.
          Audit logs will help track changes, monitor access, and enhance
          transparency across your restaurant operations.
        </p>

        <span className="mt-5 px-4 py-2 text-sm font-medium bg-primary/10 text-primary rounded-lg">
          Coming Soon
        </span>
      </div>
    </div>
  );
}
