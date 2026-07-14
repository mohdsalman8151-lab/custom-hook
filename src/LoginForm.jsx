import React from 'react'
import useForm from './hooks/useForm'
function LoginForm() {
    const initialValue = {
        email: "",
        password:''
    }
    const onSubmit = (values) =>{
        console.log("form value is : ",values)
    }
    const {values, handleChange, handleSubmit, resetForm} = useForm(initialValue,onSubmit)
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <h2>Login Form</h2>
            <input type="email"
            name="email"
            value={values.email} 
            onChange={handleChange}/>

            <br /> <br />

            <input type="password"
            name="password"
            value={values.password} 
            onChange={handleChange}/>
             <br /> <br />
             <button type='submit'>Submit</button>
             <button onClick={resetForm}> Reset</button>

        </form>
    </div>
  )
}

export default LoginForm