import { ReactNode } from "react";

interface ContainerProps {
    children?: ReactNode;
    className?: string;
    spacing?: number;
}

export default function Container({ children, className = "", spacing }: ContainerProps) {
    return <div className={`max-w-7xl mx-auto px-4 py-2 md:px-8 ${className} ${spacing && `space-y-${spacing}`}`}>{children}</div>;
}