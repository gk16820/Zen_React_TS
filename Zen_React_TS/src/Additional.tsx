import React, { useRef, useState, useCallback, useMemo, useReducer, memo } from "react";

// 1) useRef for DOM access
function UseRefExample() {
	const inputRef = useRef<HTMLInputElement | null>(null);

	const focus = () => {
		inputRef.current?.focus();
	};
	const showValue = () => {
		alert(inputRef.current?.value ?? "(empty)");
	};
	return (
		<section>
			<h3>useRef (DOM access)</h3>
	<input ref={inputRef} placeholder="Type something" />
	<button onClick={focus}>Focus</button>
	<button onClick={showValue}>Show value</button>
		</section>
	);
}
// 2) useCallback + useMemo
function CallbackMemoExample() {
	const [n, setN] = useState(30);
	const [count, setCount] = useState(0);

	// expensive computation (simple CPU-bound example)
	const expensive = useMemo(() => {
		// naive fibonacci for demo (intentionally slow for larger n)
		const fib = (x: number): number => (x < 2 ? x : fib(x - 1) + fib(x - 2));
		return fib(n);
	}, [n]);
	const increment = useCallback(() => setCount((c) => c + 1), []);

	return (
		<section>
			<h3>useCallback & useMemo</h3>
			<div>
				<label>
					n (fib):
					<input type="number" value={n} onChange={(e) => setN(Number(e.target.value))} />
				</label>
			</div>
			<div>Expensive result: {expensive}</div>
			<div>
				<button onClick={increment}>Increment count</button>
				<span> count: {count}</span>
			</div>
		</section>
	);
}

// 3) useReducer for complex state
type State = { count: number; step: number };
type Action = { type: "inc" } | { type: "dec" } | { type: "setStep"; payload: number } | { type: "reset" };
const reducer = (state: State, action: Action): State => {
	switch (action.type) {
		case "inc":
			return { ...state, count: state.count + state.step };
		case "dec":
			return { ...state, count: state.count - state.step };
		case "setStep":
			return { ...state, step: action.payload };
		case "reset":
			return { count: 0, step: 1 };
	}
};
function ReducerExample() {
	const [state, dispatch] = useReducer(reducer, { count: 0, step: 1 });

	return (
		<section>
			<h3>useReducer (complex state)</h3>
	<div>Count: {state.count}</div>
	<div>Step: {state.step}</div>
	<button onClick={() => dispatch({ type: "inc" })}>+{state.step}</button>
	<button onClick={() => dispatch({ type: "dec" })}>-{state.step}</button>
	<button onClick={() => dispatch({ type: "reset" })}>Reset</button>
	<div>
				<label>
					Set step:
					<input type="number" value={state.step} onChange={(e) => dispatch({ type: "setStep", payload: Number(e.target.value) })} />
				</label>
			</div>
		</section>
	);
}

// 4) Optimization: memoized child component
const Child = memo(function Child({ value }: { value: number }) {
	console.log("Child render");
	return <div>Memoized child value: {value}</div>;
});

function OptimizationExample() {
	const [parentCount, setParentCount] = useState(0);
	const [childValue, setChildValue] = useState(0);
	return (
		<section>
			<h3>Optimization (React.memo)</h3>
			<div>
				<button onClick={() => setParentCount((c) => c + 1)}>Re-render parent ({parentCount})</button>
			</div>
			<div>
				<label>
					Child value:
					<input type="number" value={childValue} onChange={(e) => setChildValue(Number(e.target.value))} />
				</label>
			</div>
			<Child value={childValue} />
		</section>
	);
}

export default function AdditionalExamples() {
	return (
		<div style={{ padding: 16 }}>
			<h2>React Hooks & Optimization Samples</h2>
			<UseRefExample />
			<CallbackMemoExample />
			<ReducerExample />
			<OptimizationExample />
		</div>
	);
}
