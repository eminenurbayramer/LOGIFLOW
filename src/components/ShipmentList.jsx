
function ShipmentList({ shipments, onEdit, onDelete }) {
  return (
    <section className="shipment-list">
      <h2>Sevkiyat Listesi</h2>

      {shipments.length === 0 ? (
        <p>Henüz sevkiyat kaydı bulunmamaktadır.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Sevkiyat No</th>
              <th>Firma</th>
              <th>Çıkış Noktası</th>
              <th>Varış Noktası</th>
              <th>Taşıma Türü</th>
              <th>Ağırlık (kg)</th>
              <th>Çıkış Tarihi</th>
              <th>Teslimat Tarihi</th>
              <th>Durum</th>
              <th>Açıklama</th>
              <th>İşlemler</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map(shipment => (
              <tr key={shipment.id}>
                <td>{shipment.shipmentNumber}</td>
                <td>{shipment.company}</td>
                <td>{shipment.origin}</td>
                <td>{shipment.destination}</td>
                <td>{shipment.transportType}</td>
                <td>{shipment.weight}</td>
                <td>{shipment.departureDate}</td>
                <td>{shipment.deliveryDate}</td>
<td>
  <span className={`status-badge ${
    shipment.status === "Yolda" ? "in-transit" :
    shipment.status === "Teslim Edildi" ? "delivered" :
    shipment.status === "Bekliyor" ? "pending" :
    "cancelled"
  }`}>
    {shipment.status}
  </span>
</td>
                <td>{shipment.description}</td>

                <td>
                  <button onClick={() => onEdit(shipment)}>
                    Düzenle
                  </button>

                  <button onClick={() => onDelete(shipment.id)}>
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default ShipmentList;
