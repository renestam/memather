const Numpad = () => {
    const rows = [
        ['7', '8', '9'],
        ['4', '5', '6'],
        ['1', '2', '3'],
    ];

    // Flatten the rows for grid rendering
    const numbers = rows.flat();

    return (
        <div className="">
            <div className="bg-accent p-4 text-onaccent grid grid-cols-3 gap-4 aspect-square">
                {numbers.map((num, idx) => (
                    <div
                        key={idx}
                        className="bg-primary size-full content-center items-center rounded cursor-pointer hover:bg-primary/80 transition"
                    >
                        <div className="text-center text-4xl text-onprimary font-bold">{num}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Numpad;
