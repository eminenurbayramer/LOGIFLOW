
function Stats({ shipments = [] }) {
  const totalShipments = shipments.length;

  const inTransit = shipments.filter(
    shipment => shipment.status === "Yolda"
  ).length;

  const delivered = shipments.filter(
    shipment => shipment.status === "Teslim Edildi"
  ).length;

  const pending = shipments.filter(
    shipment => shipment.status === "Bekliyor"
  ).length;

  return (
    <section className="stats">
      <div className="stat-card">
        <h3>Toplam Sevkiyat</h3>
        <p>{totalShipments}</p>
      </div>

      <div className="stat-card">
        <h3>Yoldaki Sevkiyat</h3>
        <p>{inTransit}</p>
      </div>

      <div className="stat-card">
        <h3>Teslim Edilen</h3>
        <p>{delivered}</p>
      </div>

      <div className="stat-card">
        <h3>Bekleyen Sevkiyat</h3>
        <p>{pending}</p>
      </div>
    </section>
  );
}

export default Stats;
