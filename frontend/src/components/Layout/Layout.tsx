import type { ReactNode } from "react";
import TopBar from "./TopBar";

// so can receive children
type LayoutProps = {
  children: ReactNode;
};


export default function Layout({ children }: LayoutProps) {
    return(
        <div className="min-h-screen">
            <TopBar 
                title="CVWO Forum"
                notificationCount={0}
                onSearchChange={(q) => console.log(q)}
            />
            <main className="max-w-5xl mx-auto px-4 py-6">
                {children}
            </main>
        </div>
    );
}