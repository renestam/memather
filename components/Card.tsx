type CardProps = {
    title?: string;
    description?: string;
    children?: React.ReactNode;
}

export default function Card({ title, description: body, children }: CardProps) {
    return (
        <div className={`bg-surface text-onsurface rounded-xl flex flex-col py-4 w-full`}>
            {title && <h2 className="px-5">{title}</h2>}
            {body && <p className="px-5 pt-1">{body}</p>}
            {children && <div className="divider" />}
            <div className="px-5">{children}</div>
        </div>
    );
}
