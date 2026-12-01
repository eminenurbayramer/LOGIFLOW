
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import ShipmentForm from "./components/ShipmentForm";
import ShipmentList from "./components/ShipmentList";
import ShipmentFilter from "./components/ShipmentFilter";

function App() {
  const [shipments, setShipments] = useState(() => {
    const savedShipments = localStorage.getItem("logiflow-shipments");

    return savedShipments ? JSON.parse(savedShipments) : [];
  });

  const [editingShipment, setEditingShipment] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tümü");

  useEffect(() => {
    localStorage.setItem(
      "logiflow-shipments",
      JSON.stringify(shipments)
    );
  }, [shipments]);

  function addShipment(newShipment) {
    setShipments(previousShipments => [
      ...previousShipments,
      newShipment
    ]);
  }

  function editShipment(shipment) {
    setEditingShipment(shipment);
  }

  function updateShipment(updatedShipment) {
    setShipments(previousShipments =>
      previousShipments.map(shipment =>
        shipment.id === updatedShipment.id
          ? updatedShipment
          : shipment
      )
    );

    setEditingShipment(null);
  }

  function deleteShipment(id) {
    const confirmed = window.confirm(
      "Bu sevkiyatı silmek istediğinizden emin misiniz?"
    );

    if (confirmed) {
      setShipments(previousShipments =>
        previousShipments.filter(shipment => shipment.id !== id)
      );

      if (editingShipment?.id === id) {
        setEditingShipment(null);
      }
    }
  }

  const filteredShipments = shipments.filter(shipment => {
    const search = searchTerm.trim().toLocaleLowerCase("tr");

    const matchesSearch =
      shipment.shipmentNumber.toLocaleLowerCase("tr").includes(search) ||
      shipment.company.toLocaleLowerCase("tr").includes(search) ||
      shipment.origin.toLocaleLowerCase("tr").includes(search) ||
      shipment.destination.toLocaleLowerCase("tr").includes(search);

    const matchesStatus =
      statusFilter === "Tümü" ||
      shipment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <Header />

      <main>
        <h2>Sevkiyat Yönetim Paneli</h2>
        <p>Sevkiyatlarınızı tek bir noktadan yönetin.</p>

        <Stats shipments={shipments} />

        <ShipmentForm
          key={editingShipment?.id ?? "new"}
          onAdd={addShipment}
          onUpdate={updateShipment}
          editingShipment={editingShipment}
        />

        <ShipmentFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        <ShipmentList
          shipments={filteredShipments}
          onEdit={editShipment}
          onDelete={deleteShipment}
        />
      </main>
    </div>
  );
}

export default App;
