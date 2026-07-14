import { useState } from "react";

export default function useForm(initialValue = {} , callback){
    const [values, setValues] = useState(initialValue)
    const handleChange = (e) => {
        const { name, value} = e.target
        setValues(prev => ({
            ...prev,
            [name] : value
        }))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if(callback) callback(values)
    }
    const resetForm = () => setValues(initialValue)
    return {
        values,
        handleChange,
        handleSubmit,
        resetForm
    }
}