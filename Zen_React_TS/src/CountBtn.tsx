interface CountBtnProps {
    handleCount: () => void
}

function CountBtn({ handleCount }: CountBtnProps) {
    return (
        <>
            {/* button to increase the count */}
            <button onClick={handleCount}>Increase Count</button>
        </>
    )
}

export default CountBtn
