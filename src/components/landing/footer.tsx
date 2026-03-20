// src/components/landing/footer.tsx

import Link from "next/link";
import { Sparkles } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-amber-900" />
            </div>
            <span className="font-display font-bold text-lg">
              Resume<span className="text-gradient-gold">Genie</span>
            </span>
          </Link>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/auth/login" className="hover:text-foreground transition-colors">Sign In</Link>
            <Link href="/auth/register" className="hover:text-foreground transition-colors">Sign Up</Link>
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <a href="mailto:hello@resumegenie.ai" className="hover:text-foreground transition-colors">Contact</a>
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Resume Genie. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
