import { ReactNode } from "react";

export default function Cards({ children }: { children: ReactNode }) {
    return <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">{children}</div>;
}