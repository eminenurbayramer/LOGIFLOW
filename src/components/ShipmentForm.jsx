
import { useState } from "react";

function ShipmentForm({ onAdd, onUpdate, editingShipment }) {
  const initialFormData = {
    shipmentNumber: "",
    company: "",
    origin: "",
    destination: "",
    transportType: "Karayolu",
    weight: "",
    departureDate: "",
    deliveryDate: "",
    status: "Bekliyor",
    description: ""
  };

  const [formData, setFormData] = useState(
    editingShipment || initialFormData
  );

  function handleChange(event) {
    setFormData(previousData => ({
      ...previousData,
      [event.target.name]: event.target.value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingShipment) {
      onUpdate({
        ...formData,
        id: editingShipment.id
      });
    } else {
      const newShipment = {
        ...formData,
        id: crypto.randomUUID()
      };

      onAdd(newShipment);
    }

    setFormData(initialFormData);
  }

  return (
    <section className="shipment-form">
      <h2>
        {editingShipment
          ? "Sevkiyatı Düzenle"
          : "Yeni Sevkiyat Oluştur"}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Sevkiyat Numarası</label>
        <input
          type="text"
          name="shipmentNumber"
          value={formData.shipmentNumber}
          onChange={handleChange}
          placeholder="LG-001"
          required
        />

        <label>Firma Adı</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Firma adını giriniz"
          required
        />

        <label>Çıkış Noktası</label>
        <input
          type="text"
          name="origin"
          value={formData.origin}
          onChange={handleChange}
          placeholder="Çıkış noktası"
          required
        />

        <label>Varış Noktası</label>
        <input
          type="text"
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          placeholder="Varış noktası"
          required
        />

        <label>Taşıma Türü</label>
        <select
          name="transportType"
          value={formData.transportType}
          onChange={handleChange}
        >
          <option>Karayolu</option>
          <option>Denizyolu</option>
          <option>Demiryolu</option>
          <option>Havayolu</option>
          <option>Intermodal</option>
        </select>

        <label>Yük Ağırlığı (kg)</label>
        <input
          type="number"
          name="weight"
          value={formData.weight}
          onChange={handleChange}
          min="1"
          required
        />

        <label>Çıkış Tarihi</label>
        <input
          type="date"
          name="departureDate"
          value={formData.departureDate}
          onChange={handleChange}
          required
        />

        <label>Tahmini Teslimat Tarihi</label>
        <input
          type="date"
          name="deliveryDate"
          value={formData.deliveryDate}
          onChange={handleChange}
          min={formData.departureDate}
          required
        />

        <label>Sevkiyat Durumu</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Bekliyor</option>
          <option>Yolda</option>
          <option>Teslim Edildi</option>
          <option>İptal Edildi</option>
        </select>

        <label>Açıklama</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Ek bilgiler"
        />

        <button type="submit">
          {editingShipment
            ? "Sevkiyatı Güncelle"
            : "Sevkiyatı Kaydet"}
        </button>
      </form>
    </section>
  );
}

export default ShipmentForm;
