import react, { useMemo } from 'react'

const ChildComp = (props:{arr:number[]}) => {
    const sum = useMemo(()=>{
        console.log("calculating sum")
        return props.arr.reduce((acc, curr) => acc + curr, 0)
    }, [props.arr]);

    return (
        <>
        <h1>{sum}</h1>
        <div>
            Help me to calculate sum of array
        </div>
        </>
    )
}
export default ChildComp;
