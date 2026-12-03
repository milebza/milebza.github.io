import React from 'react';

import about5 from '../../assets/about-pic-05.JPG';
import behen01 from '../../assets/behen-01.jpg';

import Menu from '../../components/Menu';

const About = () => (
  <>
    <Menu />
    <main className="about-home">

      <section className="about-home__show-desktop">
      <div className="u-grid">
        <div>
         <img
            src={behen01}
            alt="Backstage at Béhen LFW"
            className="img-fluid"
            loading="lazy"
          />
          </div>
      </div>
      </section>

      <section className="about-home__show-mobile">
      <div className="u-grid">
        <div>
          <img
            src={about5}
            alt="Detailed shot of hands holding a bag made of bread, at Fashion Week"
            className="img-fluid"
            loading="lazy"
          />
        </div>
      </div>
      </section>

      <section className="about-home__section">
        <p>
          Chilean-portuguese photographer based between Paris and Lisbon.
        <br /><button className="open-portfolio-request-popup about-home__button">
          <b>Explore my selected work</b>
        </button>
        </p>
      </section>
      <section>
        <p>For inquiries:<br /> ⊹ <b>hello@milenabaeza.com</b> </p>

        <p>Instagram:<br /> ⊹ <a
          href="https://www.instagram.com/milena.baeza/"
          target="_blank"
          rel="noreferrer"
        >@milena.baeza</a>
        </p>
      </section>

      <section className="about-home__section">
        <h2 className="about-home__title">Select clients</h2>
        <p>Vogue USA, Vogue Portugal, Triumph, Grazia Bulgaria, Florentina Leitner, Beatriz Jardinha, Undress Code, BÉHEN, PALMIZA, Maria do Carmo Studio, Mulieris Magazine, Curated by GIRLS, + more</p>
      </section>
      <br />
      <p><small>© all rights reserved</small></p>
    </main>
  </>
);

export default About;
