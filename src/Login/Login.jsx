import React from 'react'
import { useState } from 'react'

function Login() {
    const [state, setState] = useState('Signup')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    return (
        <>
            <form className='min-h-[80vh] flex item-center'>
                <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border-xl text-zinc-600 text-sm shadow-lg'>
                    <p className='text-2xl font-semibold'>{state === "Signup" ? "Create Account" : "Login"}</p>
                    <p>Please {state === "Signup" ? "Sign Up " : "Login"} to book appointment</p>
                    {state === "Signup" &&
                        <div className='w-full'>
                            <p>Full Name</p>
                            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" onChange={(e) => setName(e.target.value)} value={name} required />
                        </div>
                    }
                    <div className='w-full'>
                        <p>Email</p>
                        <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" onChange={(e) => setEmail(e.target.value)} value={email} required />
                    </div>
                    <div className='w-full'>
                        <p>Password</p>
                        <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" onChange={(e) => setPassword(e.target.value)} value={password} required />
                    </div>

                    <button className='bg-slate-800 text-white w-full py-2 rounded-md text-base'>{state === "Signup" ? "Create Account" : "Login"}</button>

                    {state === "Signup" ?
                        <p>Already have an account?<span onClick={() => setState("Login")} className='text-cyan-700 underline cursor-pointer'> Login here</span></p> :
                        <p>Create a new account?<span onClick={() => setState("Signup")} className='text-cyan-700 underline cursor-pointer'>Create Account</span></p>}

                </div>

            </form>



        </>
    )
}

export default Login
