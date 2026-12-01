
function ShipmentFilter({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter
}) {
  return (
    <section className="shipment-filter">
      <h2>Sevkiyat Ara ve Filtrele</h2>

      <input
        type="text"
        placeholder="Sevkiyat no, firma veya konum ara..."
        value={searchTerm}
        onChange={event => setSearchTerm(event.target.value)}
      />

      <select
        value={statusFilter}
        onChange={event => setStatusFilter(event.target.value)}
      >
        <option value="Tümü">Tüm Durumlar</option>
        <option value="Bekliyor">Bekliyor</option>
        <option value="Yolda">Yolda</option>
        <option value="Teslim Edildi">Teslim Edildi</option>
        <option value="İptal Edildi">İptal Edildi</option>
      </select>

      <button
        type="button"
        onClick={() => {
          setSearchTerm("");
          setStatusFilter("Tümü");
        }}
      >
        Filtreleri Temizle
      </button>
    </section>
  );
}

export default ShipmentFilter;
