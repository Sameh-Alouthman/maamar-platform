import React, { useEffect, useState } from "react";
import Sidebar from "../../components/dachboardAdmin/Sidebar";
import StatsCards from "../../components/dachboardAdmin/StatsCards";
import FilterPanel from "../../components/dachboardAdmin/FilterPanel";
import RequestsTable from "../../components/dachboardAdmin/serviceRequestsTable";
import ServicesTable from "../../components/dachboardAdmin/ServicesTable";
import ProvidersTable from "../../components/dachboardAdmin/ProvidersTable";
import HistoryLog from "../../components/dachboardAdmin/HistoryLog";
import axios from "axios";
import PropertiesTable from "../../components/dachboardAdmin/PropertiesTable";
import UsersTable from "../../components/dachboardAdmin/UsersTable";
import PropertyRequestsTable from "../../components/dachboardAdmin/propertyRequestsTable";
import ClientRequestsTable from "../../components/dachboardAdmin/ClientRequestsTable";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [services, setServices] = useState([]);
  const [providers, setProviders] = useState([]);
  const [properties, setProperties] = useState([]);
  const [propertyRequests, setPropertyRequests] = useState([]);
  const [clientRequests, setClientRequests] = useState([]);
  const [filters, setFilters] = useState({});
  const [activeSection, setActiveSection] = useState("dashboard");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const reqRes = await axios.get("http://localhost:5300/requests/admin", {
          params: filters,
          headers: { Authorization: `Bearer ${token}` },
        });

        const servRes = await axios.get("http://localhost:5300/services", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const provRes = await axios.get(
          "http://localhost:5300/user/providers",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const propRes = await axios.get("http://localhost:5300/properties");
        const userRes = await axios.get("http://localhost:5300/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const propertyRequestsRes = await axios.get(
          "http://localhost:5300/property/requests",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const clientRequestsRes = await axios.get(
          "http://localhost:5300/property/requests/client-requests",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setClientRequests(clientRequestsRes.data);
        setPropertyRequests(propertyRequestsRes.data);
        setUsers(userRes.data);
        setRequests(reqRes.data);
        setServices(servRes.data);
        setProviders(provRes.data);
        setProperties(propRes.data);
      } catch (err) {
        console.error("فشل في تحميل البيانات:", err.message);
      }
    };

    fetchData();
  }, [filters]);
  

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };


  return (
    <div className="flex flex-row-reverse">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="flex-1 p-6 mr-64 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-4 text-blue-700" dir="rtl">
          لوحة التحكم
        </h1>
        {/* <h1 className="text-2xl font-semibold text-blue-600 mb-4">
          {activeSection === "requests" && "الطلبات"}
          {activeSection === "services" && "الخدمات"}
          {activeSection === "providers" && "مقدمي الخدمة"}
          {activeSection === "history" && "سجل العمليات"}
        </h1> */}

        <StatsCards
          stats={{
            requests: requests.length,
            services: services.length,
            providers: providers.length,
          }}
        />

        {/* <FilterPanel filters={filters} setFilters={setFilters} /> */}

        {/* عرض الجداول حسب القسم النشط */}
        {activeSection === "users" && <UsersTable users={users} />}
        {activeSection === "serviceRequests" && (
          <RequestsTable
            requests={requests}
            providers={providers}
            onFilter={handleFilterChange}
          />
        )}

        {activeSection === "services" && <ServicesTable services={services} />}
        {activeSection === "providers" && (
          <ProvidersTable providers={providers} />
        )}
        {activeSection === "properties" && (
          <PropertiesTable properties={properties} />
        )}
        {activeSection === "propertyRequests" && (
          <PropertyRequestsTable requests={propertyRequests} />
        )}
        {activeSection === "clientRequests" && (
          <ClientRequestsTable clientRequests={clientRequests} />
        )}

        {activeSection === "history" && <HistoryLog requests={requests} />}
      </main>
    </div>
  );
}
