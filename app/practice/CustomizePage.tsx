import Link from "next/link";

const CustomizePage = () => {
    return (
        <section className="flex justify-center lg:px-10 bg-bg">
            <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">

                {/* numpad */}
                <div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                    <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                        <h1 className="text-center py-3 text-5xl font-bold select-none">Practice!</h1>
                        <p>This page isn&apos;t finished. Try some addition practice below.</p>
                        <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>
                        <div className="px-4 sm: p-0">
                            <Link href="/practice/ad" className="bg-muted hover:bg-muted-2 px-3 py-2.5 rounded-lg flex justify-center items-center mt-2.5">
                                <div className="text-xl text-center pb-1.5 text-onsurface break-all">Start addition practice</div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* put numpad in middle on larger screens */}
                <div className="hidden sm:block"></div>

        </section>
    );
};

export default CustomizePage;
