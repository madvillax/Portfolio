export default function CountBadge({ count, label, className }: { count: number; label: string; className: string }) {
    return (
        <span className={`text-muted tabular-nums ${className}`}>
            {count}<span className="sr-only"> {label}</span>
        </span>
    );
}
