"use client";

import { useState, useEffect } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { TextField, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { getProperties } from "@/services/properties";
import { Property } from "@/interfaces/properties";
import { CircularProgress } from "@mui/material";

export default function DashboardPage() {
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);
  const [filtered, setFiltered] = useState<Property[]>([]);
  const [filters, setFilters] = useState({
    name: "",
    address: "",
    minPrice: "",
    maxPrice: "",
  });
  const [loading, setLoading] = useState(true);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    getProperties()
      .then((data) => {
        setProperties(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const applyFilters = () => {
    let data = [...properties];
    if (filters.name)
      data = data.filter((p) =>
        p.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    if (filters.address)
      data = data.filter((p) =>
        p.address.toLowerCase().includes(filters.address.toLowerCase())
      );
    if (filters.minPrice)
      data = data.filter((p) => p.price >= Number(filters.minPrice));
    if (filters.maxPrice)
      data = data.filter((p) => p.price <= Number(filters.maxPrice));
    setFiltered(data);
  };

  const clearFilters = () => {
    setFilters({
      name: "",
      address: "",
      minPrice: "",
      maxPrice: "",
    });
    setFiltered(properties); 
  };

  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", width: 200 },
    { field: "address", headerName: "Address", width: 200 },
    { field: "price", headerName: "Price", width: 150 },
    {
      field: "image",
      headerName: "Image",
      width: 120,
      renderCell: (params) => (
        <img src={params.value} alt="property" className="w-16 h-12 rounded" />
      ),
    },
    { field: "codeInternal", headerName: "Code Internal", width: 150 },
    { field: "year", headerName: "Year", width: 100 },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    router.replace("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="w-full bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <Button variant="contained" color="error" onClick={logout}>
          Cerrar sesión
        </Button>
      </nav>      
      <div className="p-4 bg-white shadow-md flex gap-4 flex-wrap">
        <TextField
          label="Name"
          size="small"
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
        />
        <TextField
          label="Address"
          size="small"
          value={filters.address}
          onChange={(e) => setFilters({ ...filters, address: e.target.value })}
        />
        <TextField
          label="Min Price"
          type="number"
          size="small"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
        />
        <TextField
          label="Max Price"
          type="number"
          size="small"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        />
        <Button variant="contained" onClick={applyFilters}>
          Filtrar
        </Button>
        <Button variant="outlined" color="secondary" onClick={clearFilters}>
          Limpiar
        </Button>
      </div>
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <CircularProgress size={100} />
        </div>
      ) : (
        <div className="p-4">
          <div style={{ width: "100%" }}>
            <DataGrid
              rows={filtered}
              columns={columns}
              getRowId={(row) => row.id}
              pageSizeOptions={[5, 10, 20]}
              pagination
              initialState={{
                pagination: {
                  paginationModel: { pageSize: pageSize, page: 0 },
                },
              }}
              onPaginationModelChange={(model) => setPageSize(model.pageSize)}
            />
          </div>
        </div>
      )}
    </div>
  );
}