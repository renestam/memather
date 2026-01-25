type CardProps = {
    title?: string;
    children: React.ReactNode;
}

export default function Card({ title, children }: CardProps) {
    return (
        <div className={`bg-surface text-onsurface rounded-xl flex flex-col px-5 py-4 w-full`}>
            {title && <h2>{title}</h2>}
            {children}
        </div>
    );
}
