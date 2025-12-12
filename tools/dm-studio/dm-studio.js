import DA_SDK from 'https://da.live/nx/utils/sdk.js';
import { LitElement, html, nothing } from 'da-lit';

// https://smartimaging.scene7.com/is/image/DynamicMediaNA/Holiday%202025%20Ad%20400x400
// ?$imgsrc=DynamicMediaNA/blank%20400x400
// &$title=example
// &$description=Blah%20ipsum%20dolor%20sit%20amet%2C%20consectetur%20adipiscing%20elit
// &wid=2000
// &hei=2000
// &qlt=100
// &fit=constrain

const DM_BASE = 'https://smartimaging.scene7.com/is/image/DynamicMediaNA/Holiday%202025%20Ad%20400x400';

// Super Lite components
import 'https://da.live/nx/public/sl/components.js';

// Application styles
import loadStyle from './utils.js';
const styles = await loadStyle(import.meta.url);

class DMStudio extends LitElement {
  static properties = {
    path: { attribute: false },
    token: { attribute: false },
    _src: { state: true },
    _description: { state: true },
    _title: { state: true },
    _fit: { state: true },
  };

  connectedCallback() {
    super.connectedCallback();
    this.shadowRoot.adoptedStyleSheets = [styles];
    this._src = 'DynamicMediaNA/blank%20400x400';
  }

  handleInput({ target }) {
    this[`_${target.getAttribute('label').toLowerCase()}`] = target.value;
  }

  get fullUrl() {
    console.log('getting full url');
    const params = [];
    if (this._src) params.push(`$imgsrc=${encodeURIComponent(this._src)}`);
    if (this._title) params.push(`$title=${encodeURIComponent(this._title)}`);
    if (this._description) params.push(`$description=${encodeURIComponent(this._description)}`);
    if (this._fit) params.push(`fit=${encodeURIComponent(this._fit)}`);
    
    return `${DM_BASE}?${params.join('&')}`;
  }

  render() {
    return html`
      <h1>Dynamic Media Studio</h1>
      <img src="${this.fullUrl}" />
      <div>
        <sl-input label="Title" type="text" .value="${this._title}" @input=${this.handleInput}></sl-input>
      </div>
      <div>
        <sl-input label="Description" type="text" .value="${this._description}" @input=${this.handleInput}></sl-input>
      </div>
    `;
  }
}

customElements.define('dm-studio', DMStudio);

(async function init() {
  const { context, token } = await DA_SDK;
  const { org, repo } = context;

  const cmp = document.createElement('dm-studio');
  cmp.path = `/${org}/${repo}`;
  cmp.token = token;

  document.body.append(cmp);
}());