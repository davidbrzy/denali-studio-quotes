import { ReactNode } from "react";

export default function Section({ children }: { children: ReactNode }) {
    return <div className="max-w-7xl space-y-4 mx-auto my-24 px-4 py-2 md:px-8 lg:my-28 xl:my-32">{children}</div>;
}