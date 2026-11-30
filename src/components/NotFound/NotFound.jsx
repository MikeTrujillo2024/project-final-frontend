import NorFoundImage from "../../images/not-found_v1.svg"
export default function NotFound() {
  return (
    <div className="not-found">
        <img src={NorFoundImage} alt="Sin resultados" className="not-found__image"/>
      <h2 className="not-found__title">No se ha encontrado nada</h2>
      <p className="not-found__description">Lo sentimos, pero no hay nada que coincida con tus términos de búsqueda.</p>
    </div>
  );
}
