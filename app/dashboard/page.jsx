"use client"

import React, { useState } from "react"
import { db } from "@/lib/firebase"
import { collection, addDoc } from "firebase/firestore"

const Page = () => {

  const [data, setData] = useState({
    certificateNumber: "",
    initialRegistration: "",
    issueDate: "",
    expiryDate: "",
    recertificationDate: "",
    country: "",
    standard: "",
    organization: "",
    address: "",
    scope: "",
    status: "Valid"
  })

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  const submitHandler = async (e) => {
    e.preventDefault()

    try {

      await addDoc(collection(db, "certificates"), data)

      alert("Certificate Saved Successfully")

      setData({
        certificateNumber: "",
        initialRegistration: "",
        issueDate: "",
        expiryDate: "",
        recertificationDate: "",
        country: "",
        standard: "",
        organization: "",
        address: "",
        scope: "",
        status: "Valid"
      })

    } catch (error) {
      console.log(error)
      alert("Error saving certificate")
    }
  }

  return (
    <div className="flex flex-col items-center justify-center mt-10">

      <h1 className="text-2xl font-bold mb-6">
        Create Certificate
      </h1>

      <form
        onSubmit={submitHandler}
        className="border flex flex-col gap-4 p-6 w-[600px]"
      >

        <input
          type="text"
          name="certificateNumber"
          placeholder="Certificate Number"
          value={data.certificateNumber}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Date of Initial Registration</p>
        <input
          type="date"
          name="initialRegistration"
          value={data.initialRegistration}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Date of Issue</p>
        <input
          type="date"
          name="issueDate"
          value={data.issueDate}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Date of Expiry</p>
        <input
          type="date"
          name="expiryDate"
          value={data.expiryDate}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Recertification Due Date</p>
        <input
          type="date"
          name="recertificationDate"
          value={data.recertificationDate}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Country</p>
        <input
          type="text"
          name="country"
          placeholder="Pakistan"
          value={data.country}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Standard</p>
        <input
          type="text"
          name="standard"
          placeholder="ISO 9001"
          value={data.standard}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Organization</p>
        <input
          type="text"
          name="organization"
          value={data.organization}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Address</p>
        <input
          type="text"
          name="address"
          value={data.address}
          onChange={handleChange}
          className="border p-2"
        />

        <p>Scope</p>
        <input
          type="text"
          name="scope"
          value={data.scope}
          onChange={handleChange}
          className="border p-2"
        />

        <div className="flex gap-3 items-center">
          <p>Status:</p>
          <select
            name="status"
            value={data.status}
            onChange={handleChange}
            className="border p-2"
          >
            <option value="Valid">Valid</option>
            <option value="Invalid">Invalid</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Submit Form
        </button>

      </form>
    </div>
  )
}

export default Page