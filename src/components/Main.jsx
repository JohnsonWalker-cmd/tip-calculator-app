export default function Main(){
    return (
        <div className="bg-white w-full rounded-t-2xl py-6 px-3">
            <div>
                <h2 className="font-display text-grey-500 text-md mb-2">Bill</h2>
                <form className="relative mb-4">
                    <span className="absolute left-2 top-2 text-grey-400 text-xl">$</span>
                    <input
                        type="text"
                        className="w-full border bg-grey-50 py-2 px-2 text-right"
                    />
                </form>
                <h2 className="text-grey-500 font-display">Select Tip %</h2>
            </div>

        </div>
    )
}