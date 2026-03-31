"use client"

import React, { useEffect, useState } from "react"
import { db } from "@/lib/firebase"
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore"

const AdminCertificatesPage = () => {

  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch all certificates
  const fetchCertificates = async () => {
    setLoading(true)
    try {
      const snapshot = await getDocs(collection(db, "certificates"))
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setCertificates(data)
    } catch (error) {
      console.error("Error fetching certificates:", error)
    }
    setLoading(false)
  }

  // Delete certificate
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this certificate?")) return
    try {
      await deleteDoc(doc(db, "certificates", id))
      alert("Certificate deleted successfully")
      fetchCertificates() // Refresh table
    } catch (error) {
      console.error("Error deleting certificate:", error)
      alert("Failed to delete certificate")
    }
  }

  useEffect(() => {
    fetchCertificates()
  }, [])

  if (loading) return <p className="p-10 text-center">Loading certificates...</p>

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">All Certificates</h1>

      {certificates.length === 0 ? (
        <p>No certificates found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Certificate No</th>
                <th className="border p-2">Organization</th>
                <th className="border p-2">Country</th>
                <th className="border p-2">Standard</th>
                <th className="border p-2">Issue Date</th>
                <th className="border p-2">Expiry Date</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map(cert => (
                <tr key={cert.id} className="hover:bg-gray-50">
                  <td className="border p-2">{cert.certificateNumber}</td>
                  <td className="border p-2">{cert.organization}</td>
                  <td className="border p-2">{cert.country}</td>
                  <td className="border p-2">{cert.standard}</td>
                  <td className="border p-2">{cert.issueDate || "-"}</td>
                  <td className="border p-2">{cert.expiryDate || "-"}</td>
                  <td className={`border p-2 font-semibold ${cert.status === "Valid" ? "text-green-600" : "text-red-600"}`}>
                    {cert.status}
                  </td>
                  <td className="border p-2 flex gap-2">
                    {/* Optional: Edit button */}
                    <button 
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                      onClick={() => alert("Edit feature not implemented yet")}
                    >
                      Edit
                    </button>
                    {/* Delete button */}
                    <button 
                      className="bg-red-500 text-white px-2 py-1 rounded"
                      onClick={() => handleDelete(cert.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminCertificatesPage