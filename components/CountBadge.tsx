export default function CountBadge({ count, label, className }: { count: number; label: string; className: string }) {
    return (
        <span className={`rounded-full border border-line font-mono text-muted ${className}`}>
            {count}<span className="sr-only"> {label}</span>
        </span>
    );
}
