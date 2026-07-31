"use client";

import Reveal from "./Reveal";
import { Arrow, ClockIcon, PhoneIcon, PinIcon } from "./Icons";
import { site } from "@/lib/site";

export default function Visit() {
  const embed = `https://www.google.com/maps?q=${site.mapQuery}&z=16&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${site.mapQuery}`;

  return (
    <section className="sec" id="visit">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Visit</span>
          <h2>
            Come and <span className="it gt">say hello.</span>
          </h2>
          <p>81 Amhurst Road, moments from Hackney Downs station.</p>
        </Reveal>

        <div className="visit">
          <Reveal className="info">
            <div className="irow">
              <span className="ic">
                <svg viewBox="0 0 24 24">{PinIcon}</svg>
              </span>
              <div>
                <div className="t">Address</div>
                <div className="d">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </div>
              </div>
            </div>

            <div className="irow">
              <span className="ic">
                <svg viewBox="0 0 24 24">{PhoneIcon}</svg>
              </span>
              <div>
                <div className="t">Telephone</div>
                <div className="d">
                  <a href={site.phone.href}>{site.phone.display}</a>
                </div>
              </div>
            </div>

            <div className="irow">
              <span className="ic">
                <svg viewBox="0 0 24 24">{ClockIcon}</svg>
              </span>
              <div style={{ width: "100%" }}>
                <div className="t">Opening hours</div>
                <table className="hours">
                  <tbody>
                    {site.hours.map((h) => (
                      <tr key={h.day}>
                        <td>{h.day}</td>
                        <td>{h.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Google's default palette is filtered into the brand's neutrals
              (and inverted in dark mode) via --map-filter in globals.css. */}
          <Reveal kind="scale" className="mapcard">
            <iframe loading="lazy" title="Liz Hair and Beauty Salon on the map" src={embed} />
            <span className="pin">
              <i />
            </span>
            <div className="map-card">
              <div>
                <div className="t">{site.name}</div>
                <div className="a">
                  {site.address.line1}, {site.postcode}
                </div>
              </div>
              <a className="btn btn-sm" target="_blank" rel="noopener" href={directions}>
                Get directions <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
