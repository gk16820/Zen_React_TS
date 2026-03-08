interface AgeBtnProps {
    handleAge: () => void
}

function AgeBtn({ handleAge }: AgeBtnProps) {
    return (
        <>
            {/* button to increase the age */}
            <button onClick={handleAge}>Increase Age</button>
        </>
    )
}

export default AgeBtn
