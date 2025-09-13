import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function ShowForm() {

   // const { data, setData, post, errors } = useForm({subject: "", message: ""})

    const [form, setForm] = useState({subject: "", message: ""});
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
      //  post("/api/form");
        try{
            const response = await fetch("/api/form", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(form)
            });

            const result = await response.json();
            if(result.success){
                setStatus("success" + result.message)
                setForm({subject: "", message:""})
            } else {
                setStatus("Failed")
            }
        } catch (error) {
            setStatus("something went wrong", error)
        }   
    }

    return (
        <div className="p-8 space-y-4">
            <h1 className="text-2xl font-bold">Email form</h1>
            <p className="text-sm text-gray-700">Use this form to send an email.</p>
            {status && <p className="mb-2">{status}</p>}
            <form className="space-y-2 w-full max-w-lg" onSubmit={handleSubmit}>
                <input className="block w-full border border-gray-500 p-1" type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required/>
                <textarea className="block w-full border border-gray-500 p-1" name="message" placeholder="Email body" rows="5" value={form.message} onChange={handleChange} required />
                <button type="submit" className="bg-gray-800 hover:bg-black text-white p-2 rounded">Submit form</button>
            </form>
        </div>
    );
}
