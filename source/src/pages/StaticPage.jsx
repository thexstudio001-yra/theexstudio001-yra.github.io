import MapBox from "../components/MapBox.jsx";

function pageBody(html) {
  const start = html.indexOf("</header>");
  const end = html.indexOf("<footer");
  if (start === -1 || end === -1 || end < start) return html;
  return html.slice(start + "</header>".length, end);
}

export default function StaticPage({ html, showMap }) {
  const body = pageBody(html);
  return (
    <>
      <main id="main" dangerouslySetInnerHTML={{ __html: body }} />
      {showMap && (
        <section className="visit-map-band">
          <div className="wrap">
            <MapBox />
          </div>
        </section>
      )}
    </>
  );
}
