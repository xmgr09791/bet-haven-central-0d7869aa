import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="hidden md:block border-t border-border bg-card py-6">
      <div className="px-6 max-w-4xl mx-auto space-y-2">
        <div className="text-center text-[11px] font-semibold text-foreground">
          © 2026 Veltrix Dev. All rights reserved.
        </div>
        <p className="text-center text-[10px] text-muted-foreground leading-relaxed">
          Veltrix Dev is a premium software development and automation solutions provider. All content, designs, code, systems, and technologies are the intellectual property of Veltrix Dev. Unauthorized copying, reproduction, distribution, or modification of any part of this platform is strictly prohibited.
        </p>
      </div>
    </footer>
  );
}
