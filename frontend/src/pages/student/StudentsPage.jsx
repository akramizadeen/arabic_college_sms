import React from "react";

const StudentsPage = () => {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">Students</h1>
      <p className="mb-4">This is where you can manage students.</p>

      <div>
        <form action="">
            <input type="text" placeholder="Search students..." className="border p-2 rounded w-full md:w-1/3 mb-4" />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mx-2 cursor-pointer">Search</button>
        </form>
      </div>

      <table className="table-auto md:table-fixed mt-5">
        <thead className="bg-gray-700 text-gray-50">
          <tr>
            <th className="border px-4 py-2">NO</th>
            <th className="border px-4 py-2">Index No</th>
            <th className="border px-4 py-2">First Name</th>
            <th className="border px-4 py-2">Last Name</th>
            <th className="border px-4 py-2">Address</th>
            <th className="border px-4 py-2">contact Number</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-4 py-2">01</td>
            <td className="border px-4 py-2">1001</td>
            <td className="border px-4 py-2">John</td>
            <td className="border px-4 py-2">Doe</td>
            <td className="border px-4 py-2">123 Main St</td>
            <td className="border px-4 py-2">555-1234</td>
          </tr>
          <tr>
            <td className="border px-4 py-2">02</td>
            <td className="border px-4 py-2">1002</td>
            <td className="border px-4 py-2">Jane</td>
            <td className="border px-4 py-2">Smith</td>
            <td className="border px-4 py-2">456 Oak Ave</td>
            <td className="border px-4 py-2">555-5678</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default StudentsPage;
