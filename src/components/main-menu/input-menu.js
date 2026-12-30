import { LitElement, html } from 'lit';
import { msg, updateWhenLocaleChanges } from '@lit/localize';
import { ContextConsumer } from '@lit/context';
import { dataTypeContext } from '../../contexts.js';


export class InputMenu extends LitElement {

  _dataTypeConsumer = new ContextConsumer(this, { context: dataTypeContext, subscribe: true });

  static properties = {
    name: { type:String }
  }

  constructor() {
    super();
    updateWhenLocaleChanges(this);
  }

  changeFileName(e){
    const name = e.target.value;
    this._dataTypeConsumer.value.name = name;

    // detail: string con el nombre del proyecto
    this.dispatchEvent(new CustomEvent('change-input-name', {
      bubbles: true,
      composed: true,
      detail: name
    }));
  }

  render() {

    return html`
    <div class="navbar-item">
      <input class="input" @change=${this.changeFileName} type="text" size="10" placeholder="${msg('Model name')}" .value=${this.name ?? ''}>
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

window.customElements.define('input-menu', InputMenu);
