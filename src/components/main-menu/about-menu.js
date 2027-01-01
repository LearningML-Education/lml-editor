import { LitElement, html } from 'lit';
import { msg, updateWhenLocaleChanges } from '@lit/localize';
import { assetUrl } from '../../utils/assetPaths.js';
import { LICENSE_URL, SOURCE_URL } from '../../utils/project-links.js';

export class AboutMenu extends LitElement {

  static properties = {
    activeClass: { String }
  }

  constructor() {
    super();
    this.showAbout = false;
    this.activeClass = "";
    updateWhenLocaleChanges(this);
  }

  handleClick() {
    this.activeClass = "is-active";
  }

  handleHide() {
    this.activeClass = "";
  }

  render() {

    return html`
    <div class="navbar-item">
      <button class="button is-info" @click="${this.handleClick}">
        ${msg("About")}
      </button>
    </div>
    <div class="modal ${this.activeClass}">
    <div class="modal-background"></div>
    <div class="modal-content">
        <div class="card">
            <div class="card-image">
                <figure class="figure">
                    <img src="${assetUrl('images/genio_maquina.jpg')}" alt="LearningML Genius">
                </figure>
            </div>
            <div class="card-content">
                <div class="media">                                    
                    <div class="media-content">
                        <p>LearningML® Copyright © 2024-2027 Juan David Rodríguez García</p>
                        <p class="is-size-7">${msg("Free software under the GNU AGPL license, version 3 or later.")}</p>
                        <p class="is-size-7">${msg("The name LearningML® is a registered trademark of Juan David Rodríguez García and is not covered by that license.")}</p>
                        <p class="is-size-7">
                          <a target="_blank" href="${LICENSE_URL}">${msg("License")}</a> |
                          <a target="_blank" href="${SOURCE_URL}">${msg("Source code")}</a>
                        </p>
                    </div>
                </div>
                <div class="media">
                  <div class="media-content">
                        <p>${msg("Translations made with AI (subject to review).")}</p>
                        <p>${msg("Cover images generated with DALL-E.")}</p>
                        <p>${msg(html`Image of the genie courtesy of <a target="_blank" href="https://robermargan.blogspot.com/p/curriculum-vitae.html">Roberto Marcano Ganzo</a>`)}</p>
                    </div>   
                  </div>
                <div class="content">
                  <p>${msg("Learn Machine Learning in the easiest and most fun way")}</p>
                  <a target="_blank" href="https://web.learningml.org/agradecimientos/">${msg("Acknowledgements")}</a> |
                  <a target="_blank" href="https://web.learningml.org/patrocinadores-de-learningml/">${msg("Sponsors")}</a> |
                  <a target="_blank" href="https://web.learningml.org/acerca-de-learningml-y-su-autor/">${msg("The Project")}</a>
                </div>
              
            </div>
        </div>
    </div>
    <button @click=${this.handleHide} class="modal-close is-large" aria-label="close"></button>
</div> 
    `
  }

  createRenderRoot() {
    const root = super.createRenderRoot();
    const initShadow = globalThis.__lmlInitShadowRoot;
    if (typeof initShadow === 'function') {
      initShadow(this, root);
    }
    return root;
  }
}

window.customElements.define('about-menu', AboutMenu);
