import { LitElement, html } from 'lit';
import { msg, updateWhenLocaleChanges } from '@lit/localize';
import { LICENSE_URL, SOURCE_URL } from '../../utils/project-links.js';

export class FooterCopyRight extends LitElement {

  constructor() {
    super();
    updateWhenLocaleChanges(this);
  }

  render() {

    return html`
  <div class="notification is-primary is-light">
    <div class="content has-text-centered">
      <p>
        <strong>LearningML®</strong> Copyright © 2024-2027 <a href="https://juandarodriguez.es">Juan David Rodríguez García</a>
      </p>
      <p class="is-size-7">
        ${msg("LearningML is free software: you can use, study, modify and share it under the GNU AGPL license, version 3 or later.")}
        <strong>${msg("If you modify it and offer it on another server, you must give its users access to the source code of your version.")}</strong>
      </p>
      <p class="is-size-7">${msg("The name LearningML® is a registered trademark of Juan David Rodríguez García and is not covered by that license.")}</p>
      <p class="is-size-7">${msg(html`If you use LearningML in your own project or server, we would be grateful if you told us at <a href="mailto:info@learningml.org">info@learningml.org</a>.`)}</p>
      <p class="is-size-7">
        <a target="_blank" href="${LICENSE_URL}">${msg("License")}</a> |
        <a target="_blank" href="${SOURCE_URL}">${msg("Source code")}</a>
      </p>
    </div>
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

window.customElements.define('footer-copyright', FooterCopyRight);
