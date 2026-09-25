const theme = {
    page: "",
    container: "mx-auto grid max-w-6xl gap-10 px-5 py-12  grid-flow-col auto-cols-min",
    button1: "w-20 border-yellow-100 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-200",
    button2: "w-20 border-yellow-200 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-300",
    button3: "w-20 border-yellow-300 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-400",
    button4: "w-20 border-yellow-400 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-500",
    button5: "w-20 border-yellow-500 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-600",
    button6: "w-20 border-yellow-600 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-700",
    button7: "w-20 border-yellow-700 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-800",
    filledButton1: "w-20 bg-yellow-100 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-200",
    filledButton2: "w-20 bg-yellow-200 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-300",
    filledButton3: "w-20 bg-yellow-300 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-400",
    filledButton4: "w-20 bg-yellow-400 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-500",
    filledButton5: "w-20 bg-yellow-500 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-600",
    filledButton6: "w-20 bg-yellow-600 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-700",
    filledButton7: "w-20 bg-yellow-700 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-yellow-800",
    filledAmberButton1: "w-20 bg-amber-100 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-200",
    filledAmberButton2: "w-20 bg-amber-200 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-300",
    filledAmberButton3: "w-20 bg-amber-300 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-400",
    filledAmberButton4: "w-20 bg-amber-400 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-500",
    filledAmberButton5: "w-20 bg-amber-500 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-600",
    filledAmberButton6: "w-20 bg-amber-600 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-700",
    filledAmberButton7: "w-20 bg-amber-700 h-fit self-center p-2 rounded mx-3 font-bold hover:bg-amber-800",
};

function TestPage() {
    return (
        <div class={theme.page}>
            <div class={theme.container}>
                <button class={theme.button1}>100</button>
                <button class={theme.button2}>200</button>
                <button class={theme.button3}>300</button>
                <button class={theme.button4}>400</button>
                <button class={theme.button5}>500</button>
                <button class={theme.button6}>600</button>
                <button class={theme.button7}>700</button>
            </div>
            <div class={theme.container}>
                <button class={theme.filledButton1}>100</button>
                <button class={theme.filledButton2}>200</button>
                <button class={theme.filledButton3}>300</button>
                <button class={theme.filledButton4}>400</button>
                <button class={theme.filledButton5}>500</button>
                <button class={theme.filledButton6}>600</button>
                <button class={theme.filledButton7}>700</button>
            </div>
            <div class={theme.container}>
                <button class={theme.filledAmberButton1}>100</button>
                <button class={theme.filledAmberButton2}>200</button>
                <button class={theme.filledAmberButton3}>300</button>
                <button class={theme.filledAmberButton4}>400</button>
                <button class={theme.filledAmberButton5}>500</button>
                <button class={theme.filledAmberButton6}>600</button>
                <button class={theme.filledAmberButton7}>700</button>
            </div>
        </div>
    );
}

export default TestPage;