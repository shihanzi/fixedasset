import { useState, useEffect } from "react";

export default function AssetManager() {
    const [assets, setAssets] = useState([]);
    const [form, setForm] = useState({
        assetCode: "",
        name: "",
        acquisitionCost: "",
        acquisitionDate: "",
        categoryId: "",
        locationId: "",
        departmentId: "",
        custodianId: ""
    });
    const [error, setError] = useState("");

    useEffect(() => {
        loadAssets();
    }, []);

    async function loadAssets() {
        const res = await fetch("http://localhost:5241/api/Assets");
        const data = await res.json();
        setAssets(data);
    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const payload = {
            assetCode: form.assetCode,
            name: form.name,
            acquisitionCost: parseFloat(form.acquisitionCost),
            acquisitionDate: form.acquisitionDate,
            categoryId: parseInt(form.categoryId),
            locationId: parseInt(form.locationId),
            departmentId: parseInt(form.departmentId),
            custodianId: parseInt(form.custodianId)
        };

        const res = await fetch("http://localhost:5241/api/Assets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            const msg = await res.text();
            setError(msg);
            return;
        }

        setForm({
            assetCode: "",
            name: "",
            acquisitionCost: "",
            acquisitionDate: "",
            categoryId: "",
            locationId: "",
            departmentId: "",
            custodianId: ""
        });

        loadAssets();
    }

    return (
        <div className="p-10 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">
                Fixed Asset Manager
            </h1>

            {/* Form Card */}
            <div className="bg-white shadow-md rounded-xl p-6 mb-10 border">
                <h2 className="text-xl font-semibold mb-4">Create Asset</h2>

                {error && (
                    <p className="text-red-500 mb-3 font-medium">{error}</p>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                    {[
                        { name: "assetCode", label: "Asset Code" },
                        { name: "name", label: "Name" },
                        { name: "acquisitionCost", label: "Acquisition Cost", type: "number" },
                        { name: "acquisitionDate", label: "Acquisition Date", type: "date" },
                        { name: "categoryId", label: "Category ID", type: "number" },
                        { name: "locationId", label: "Location ID", type: "number" },
                        { name: "departmentId", label: "Department ID", type: "number" },
                        { name: "custodianId", label: "Custodian ID", type: "number" }
                    ].map(field => (
                        <div key={field.name} className="flex flex-col">
                            <label className="text-gray-600 mb-1">{field.label}</label>
                            <input
                                type={field.type || "text"}
                                name={field.name}
                                value={form[field.name]}
                                onChange={handleChange}
                                className="border rounded-lg px-3 py-2 focus:ring focus:border-blue-400"
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        className="col-span-2 mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Save Asset
                    </button>
                </form>
            </div>

            {/* Assets Table */}
            <div className="bg-white shadow-md rounded-xl p-6 border">
                <h2 className="text-xl font-semibold mb-4">Assets</h2>

                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b">
                            <th className="p-2 text-left">Code</th>
                            <th className="p-2 text-left">Name</th>
                            <th className="p-2">Cost</th>
                            <th className="p-2">Book Value</th>
                            <th className="p-2">Depreciated</th>
                            <th className="p-2">Category</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assets.map(a => (
                            <tr key={a.assetId} className="border-b hover:bg-gray-50">
                                <td className="p-2">{a.assetCode}</td>
                                <td className="p-2">{a.name}</td>
                                <td className="p-2 text-center">{a.acquisitionCost}</td>
                                <td className="p-2 text-center">{a.bookValue}</td>
                                <td className="p-2 text-center">{a.currentDepreciatedValue}</td>
                                <td className="p-2 text-center">{a.categoryName}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}