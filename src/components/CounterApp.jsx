import { useCounter } from "../hooks/useCounter"

export const CounterApp = () => {
    const { counter, increment, reset, decrement } = useCounter(0)

    return (
        <>
            <h3>Counter: {counter}</h3>
            <button type="button" className="btn btn-success" onClick={() => increment()}>Increment</button>
            <button type="button" className="btn btn-secondary" onClick={() => reset()}>Reset</button>
            <button type="button" className="btn btn-danger" onClick={() => decrement(1, false)}>Decrement</button >
        </>
    )
}
