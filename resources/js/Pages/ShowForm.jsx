import React from "react";
import { useForm } from "@inertiajs/react";

export default function ShowForm({ status }) {
  const { data, setData, post, processing, errors } = useForm({
    subject: "",
    message: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    post("/form"); 
  }

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Email form</h1>
      <p className="text-sm text-gray-700">Use this form to send an email.</p>
      {status && <p className="mb-2">{status}</p>}
      <form onSubmit={handleSubmit} className="space-y-2 w-full max-w-lg">
        <input
          type="text"
          name="subject"
          className="block w-full border border-gray-500 p-1"
          value={data.subject}
          onChange={(e) => setData("subject", e.target.value)}
          placeholder="Subject"
          required
        />
        <textarea
          name="message"
          value={data.message}
          onChange={(e) => setData("message", e.target.value)}
          placeholder="Message"
          className="block w-full border border-gray-500 p-1"
          required
        />
        <button
          disabled={processing}
          className="bg-gray-800 hover:bg-black text-white p-2 rounded"
        >
          Send
        </button>
        {errors.subject && <p>{errors.subject}</p>}
        {errors.message && <p>{errors.message}</p>}
      </form>
    </div>
  );
}
