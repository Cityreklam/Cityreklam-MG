import { useEffect } from 'react';

const wfPageId = '6a2978f4eee6b8a5fd29182f';
const pageTitle = 'Style Guide';

const html = `

  <div class="page-wrapper">
    <div class="global-styles">
      <div class="style-overrides w-embed">
        <style>
/* Ensure all elements inherit the color from its parent */
a,
.w-input,
.w-select,
.w-tab-link,
.w-nav-link,
.w-nav-brand,
.w-dropdown-btn,
.w-dropdown-toggle,
.w-slider-arrow-left,
.w-slider-arrow-right,
.w-dropdown-link {
  color: inherit;
  text-decoration: inherit;
  font-size: inherit;
}
/* Focus state style for keyboard navigation for the focusable elements */
*[tabindex]:focus-visible,
  input[type="file"]:focus-visible {
   outline: 0.125rem solid #4d65ff;
   outline-offset: 0.125rem;
}
/* Get rid of top margin on first element in any rich text element */
.w-richtext > :not(div):first-child, .w-richtext > div:first-child > :first-child {
  margin-top: 0 !important;
}
/* Get rid of bottom margin on last element in any rich text element */
.w-richtext>:last-child, .w-richtext ol li:last-child, .w-richtext ul li:last-child {
	margin-bottom: 0 !important;
}
/* Prevent all click and hover interaction with an element */
.pointer-events-off {
	pointer-events: none;
}
/* Enables all click and hover interaction with an element */
.pointer-events-on {
  pointer-events: auto;
}
/* Create a class of .div-square which maintains a 1:1 dimension of a div */
.div-square::after {
	content: "";
	display: block;
	padding-bottom: 100%;
}
/* Make sure containers never lose their center alignment */
.container-medium,.container-small, .container-large {
	margin-right: auto !important;
  margin-left: auto !important;
}
/* Apply "..." after 3 lines of text */
.text-style-3lines {
	display: -webkit-box;
	overflow: hidden;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
}
/* Apply "..." after 2 lines of text */
.text-style-2lines {
	display: -webkit-box;
	overflow: hidden;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
}
/* Adds inline flex display */
.display-inlineflex {
  display: inline-flex;
}
/* These classes are never overwritten */
.hide {
  display: none !important;
}
/* Remove default Webflow chevron from form select */
select{
  -webkit-appearance:none;
}
@media screen and (max-width: 991px) {
    .hide, .hide-tablet {
        display: none !important;
    }
}
  @media screen and (max-width: 767px) {
    .hide-mobile-landscape{
      display: none !important;
    }
}
  @media screen and (max-width: 479px) {
    .hide-mobile{
      display: none !important;
    }
}
.margin-0 {
  margin: 0rem !important;
}
.padding-0 {
  padding: 0rem !important;
}
.spacing-clean {
padding: 0rem !important;
margin: 0rem !important;
}
.margin-top {
  margin-right: 0rem !important;
  margin-bottom: 0rem !important;
  margin-left: 0rem !important;
}
.padding-top {
  padding-right: 0rem !important;
  padding-bottom: 0rem !important;
  padding-left: 0rem !important;
}
.margin-right {
  margin-top: 0rem !important;
  margin-bottom: 0rem !important;
  margin-left: 0rem !important;
}
.padding-right {
  padding-top: 0rem !important;
  padding-bottom: 0rem !important;
  padding-left: 0rem !important;
}
.margin-bottom {
  margin-top: 0rem !important;
  margin-right: 0rem !important;
  margin-left: 0rem !important;
}
.padding-bottom {
  padding-top: 0rem !important;
  padding-right: 0rem !important;
  padding-left: 0rem !important;
}
.margin-left {
  margin-top: 0rem !important;
  margin-right: 0rem !important;
  margin-bottom: 0rem !important;
}
.padding-left {
  padding-top: 0rem !important;
  padding-right: 0rem !important;
  padding-bottom: 0rem !important;
}
.margin-horizontal {
  margin-top: 0rem !important;
  margin-bottom: 0rem !important;
}
.padding-horizontal {
  padding-top: 0rem !important;
  padding-bottom: 0rem !important;
}
.margin-vertical {
  margin-right: 0rem !important;
  margin-left: 0rem !important;
}
.padding-vertical {
  padding-right: 0rem !important;
  padding-left: 0rem !important;
}
/* Apply "..." at 100% width */
.truncate-width { 
		width: 100%; 
    white-space: nowrap; 
    overflow: hidden; 
    text-overflow: ellipsis; 
}
/* Removes native scrollbar */
.no-scrollbar {
    -ms-overflow-style: none;
    overflow: -moz-scrollbars-none; 
}
.no-scrollbar::-webkit-scrollbar {
    display: none;
}
</style>
      </div>
      <div class="color-schemes w-embed">
        <style>
/* Color Schemes Controls*/
<meta name="relume-color-schemes" content="false"/>
  .color-scheme-1 {
/*All sections should point to Color Scheme 1*/
  }
  .color-scheme-2 {
    --color-scheme-1--text: var(--color-scheme-2--text);
    --color-scheme-1--background: var(--color-scheme-2--background);
    --color-scheme-1--foreground: var(--color-scheme-2--foreground);
    --color-scheme-1--border: var(--color-scheme-2--border);
    --color-scheme-1--accent: var(--color-scheme-2--accent);
  }
  .color-scheme-3 {
    --color-scheme-1--text: var(--color-scheme-3--text);
    --color-scheme-1--background: var(--color-scheme-3--background);
    --color-scheme-1--foreground: var(--color-scheme-3--foreground);
    --color-scheme-1--border: var(--color-scheme-3--border);
    --color-scheme-1--accent: var(--color-scheme-3--accent);
  }
  .color-scheme-4 {
    --color-scheme-1--text: var(--color-scheme-4--text);
    --color-scheme-1--background: var(--color-scheme-4--background);
    --color-scheme-1--foreground: var(--color-scheme-4--foreground);
    --color-scheme-1--border: var(--color-scheme-4--border);
    --color-scheme-1--accent: var(--color-scheme-4--accent);
  }
  .color-scheme-5 {
    --color-scheme-1--text: var(--color-scheme-5--text);
    --color-scheme-1--background: var(--color-scheme-5--background);
    --color-scheme-1--foreground: var(--color-scheme-5--foreground);
    --color-scheme-1--border: var(--color-scheme-5--border);
    --color-scheme-1--accent: var(--color-scheme-5--accent);
  }
  .color-scheme-6 {
    --color-scheme-1--text: var(--color-scheme-6--text);
    --color-scheme-1--background: var(--color-scheme-6--background);
    --color-scheme-1--foreground: var(--color-scheme-6--foreground);
    --color-scheme-1--border: var(--color-scheme-6--border);
    --color-scheme-1--accent: var(--color-scheme-6--accent);
  }
  .color-scheme-7 {
    --color-scheme-1--text: var(--color-scheme-7--text);
    --color-scheme-1--background: var(--color-scheme-7--background);
    --color-scheme-1--foreground: var(--color-scheme-7--foreground);
    --color-scheme-1--border: var(--color-scheme-7--border);
    --color-scheme-1--accent: var(--color-scheme-7--accent);
  }
  .color-scheme-8 {
    --color-scheme-1--text: var(--color-scheme-8--text);
    --color-scheme-1--background: var(--color-scheme-8--background);
    --color-scheme-1--foreground: var(--color-scheme-8--foreground);
    --color-scheme-1--border: var(--color-scheme-8--border);
    --color-scheme-1--accent: var(--color-scheme-8--accent);
  }
  .color-scheme-9 {
    --color-scheme-1--text: var(--color-scheme-9--text);
    --color-scheme-1--background: var(--color-scheme-9--background);
    --color-scheme-1--foreground: var(--color-scheme-9--foreground);
    --color-scheme-1--border: var(--color-scheme-9--border);
    --color-scheme-1--accent: var(--color-scheme-9--accent);
  }
  .color-scheme-10 {
    --color-scheme-1--text: var(--color-scheme-10--text);
    --color-scheme-1--background: var(--color-scheme-10--background);
    --color-scheme-1--foreground: var(--color-scheme-10--foreground);
    --color-scheme-1--border: var(--color-scheme-10--border);
    --color-scheme-1--accent: var(--color-scheme-10--accent);
  }
/* Inherit slider dot colors */
.w-slider-dot {
  background-color: var(--color-scheme-1--text);
  opacity: 0.20;
}
.w-slider-dot.w-active {
  background-color: var(--color-scheme-1--text);
  opacity: 1;
}
/* Override .w-slider-nav-invert styles */
.w-slider-nav-invert .w-slider-dot {
  background-color: var(--color-scheme-1--text) !important;
  opacity: 0.20 !important;
}
.w-slider-nav-invert .w-slider-dot.w-active {
  background-color: var(--color-scheme-1--text) !important;
  opacity: 1 !important;
}
</style>
      </div>
    </div>
    <div class="main-wrapper">
      <div class="padding-global-3">
        <div class="container-large">
          <div class="rl-styleguide_nav">
            <a href="#typography" class="rl-styleguide_nav-link w-inline-block">
              <div>Typography</div>
            </a>
            <a href="#colors" class="rl-styleguide_nav-link w-inline-block">
              <div>Colors</div>
            </a>
            <a href="#UI-elements" class="rl-styleguide_nav-link w-inline-block">
              <div>UI Elements</div>
            </a>
            <a href="#radius" class="rl-styleguide_nav-link w-inline-block">
              <div>Radius</div>
            </a>
            <a href="#effects" class="rl-styleguide_nav-link w-inline-block">
              <div>Effects</div>
            </a>
            <a href="#structure-classes" class="rl-styleguide_nav-link w-inline-block">
              <div>Structure Classes</div>
            </a>
          </div>
          <div class="rl-styleguide_elements">
            <div class="rl-styleguide_header">
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd03-fd29182f" class="rl-styleguide_heading-wrapper"><img id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd04-fd29182f" loading="lazy" alt="" src="images/Logo.svg">
                <div class="margin-top margin-small">
                  <div>Relume Style Guide V3.0</div>
                </div>
              </div>
              <div class="button-group">
                <a href="https://www.finsweet.com/client-first/docs/intro" target="_blank" class="button-6 is-secondary is-small is-icon w-inline-block">
                  <div>Relume Resources</div>
                  <div class="icon-embed-xsmall w-embed"><svg width="20" height="20" viewbox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M17.5 15.8333V11.25C17.5 11.0199 17.3135 10.8333 17.0833 10.8333H16.25C16.0199 10.8333 15.8333 11.0199 15.8333 11.25V15.8333H4.16667V4.16667H8.75C8.98012 4.16667 9.16667 3.98012 9.16667 3.75V2.91667C9.16667 2.68655 8.98012 2.5 8.75 2.5H4.16667C3.24619 2.5 2.5 3.24619 2.5 4.16667V15.8333C2.5 16.7538 3.24619 17.5 4.16667 17.5H15.8333C16.7538 17.5 17.5 16.7538 17.5 15.8333ZM17.0917 2.69167L17.3167 2.91667V2.90833C17.4299 3.02132 17.4955 3.17342 17.5 3.33333V8.75C17.5 8.98012 17.3135 9.16667 17.0833 9.16667H16.25C16.0199 9.16667 15.8333 8.98012 15.8333 8.75V5.35L8.8 12.375C8.72176 12.4539 8.61527 12.4982 8.50417 12.4982C8.39307 12.4982 8.28657 12.4539 8.20833 12.375L7.625 11.7917C7.54612 11.7134 7.50175 11.6069 7.50175 11.4958C7.50175 11.3847 7.54612 11.2782 7.625 11.2L14.6583 4.16667H11.25C11.0199 4.16667 10.8333 3.98012 10.8333 3.75V2.91667C10.8333 2.68655 11.0199 2.5 11.25 2.5H16.6667C16.8278 2.50668 16.98 2.57535 17.0917 2.69167Z" fill="currentColor"></path>
                    </svg></div>
                </a>
                <a href="https://www.finsweet.com/client-first/docs/intro" target="_blank" class="button-6 is-secondary is-small is-icon w-inline-block">
                  <div>Client-First v2.1</div>
                  <div class="icon-embed-xsmall w-embed"><svg width="20" height="20" viewbox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M17.5 15.8333V11.25C17.5 11.0199 17.3135 10.8333 17.0833 10.8333H16.25C16.0199 10.8333 15.8333 11.0199 15.8333 11.25V15.8333H4.16667V4.16667H8.75C8.98012 4.16667 9.16667 3.98012 9.16667 3.75V2.91667C9.16667 2.68655 8.98012 2.5 8.75 2.5H4.16667C3.24619 2.5 2.5 3.24619 2.5 4.16667V15.8333C2.5 16.7538 3.24619 17.5 4.16667 17.5H15.8333C16.7538 17.5 17.5 16.7538 17.5 15.8333ZM17.0917 2.69167L17.3167 2.91667V2.90833C17.4299 3.02132 17.4955 3.17342 17.5 3.33333V8.75C17.5 8.98012 17.3135 9.16667 17.0833 9.16667H16.25C16.0199 9.16667 15.8333 8.98012 15.8333 8.75V5.35L8.8 12.375C8.72176 12.4539 8.61527 12.4982 8.50417 12.4982C8.39307 12.4982 8.28657 12.4539 8.20833 12.375L7.625 11.7917C7.54612 11.7134 7.50175 11.6069 7.50175 11.4958C7.50175 11.3847 7.54612 11.2782 7.625 11.2L14.6583 4.16667H11.25C11.0199 4.16667 10.8333 3.98012 10.8333 3.75V2.91667C10.8333 2.68655 11.0199 2.5 11.25 2.5H16.6667C16.8278 2.50668 16.98 2.57535 17.0917 2.69167Z" fill="currentColor"></path>
                    </svg></div>
                </a>
              </div>
            </div>
            <div id="typography" class="rl-styleguide_typography">
              <div class="rl-styleguide_heading">Typography</div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">HTML Headings Tags<br><span class="rl-styleguide_subheading-small">HTML tags define default Heading styles.</span><br></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd1b-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd1c-fd29182f" class="rl-styleguide_label is-html-tag">All H1 Headings</div>
                  <h1 class="heading-47">Heading 1</h1>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd20-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd21-fd29182f" class="rl-styleguide_label is-html-tag">All H2 Headings</div>
                  <h2 class="heading-48">Heading 2</h2>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd25-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd26-fd29182f" class="rl-styleguide_label is-html-tag">All H3 Headings</div>
                  <h3 class="heading-56">Heading 3</h3>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd2a-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd2b-fd29182f" class="rl-styleguide_label is-html-tag">All H4 Headings</div>
                  <h4 class="heading-57">Heading 4</h4>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd2f-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd30-fd29182f" class="rl-styleguide_label is-html-tag">All H5 Headings</div>
                  <h5>Heading 5</h5>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd34-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd35-fd29182f" class="rl-styleguide_label is-html-tag">All H6 Headings</div>
                  <h6>Heading 6</h6>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Heading Classes<br><span class="rl-styleguide_subheading-small">Heading classes when typography style doesn&#x27;t match the default HTML tag.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd3f-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd40-fd29182f" class="rl-styleguide_label">heading-style-h1</div>
                  <h1 class="heading-style-h1">Heading-style-h1 - Huvudrub</h1>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd44-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd45-fd29182f" class="rl-styleguide_label">heading-style-h2</div>
                  <h2 class="heading-style-h2">Heading-style-h2 - underrubrik</h2>
                </div>
                <div id="w-node-_9b54797a-3e5b-7f75-8554-fccb43f2476b-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-_9b54797a-3e5b-7f75-8554-fccb43f2476c-fd29182f" class="rl-styleguide_label">heading-style-h2-70-56</div>
                  <h2 class="heading-style-h2-70-56">Heading-style-h2 - rubrik start kort testa </h2>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd49-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd4a-fd29182f" class="rl-styleguide_label">heading-style-h3</div>
                  <h2 class="heading-style-h3">Heading-style-h3</h2>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd4e-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd4f-fd29182f" class="rl-styleguide_label">heading-style-h4</div>
                  <h2 class="heading-style-h4">Heading-style-h4</h2>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd53-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd54-fd29182f" class="rl-styleguide_label">heading-style-h5</div>
                  <h2 class="heading-style-h5">Heading-style-h5</h2>
                </div>
                <div id="w-node-_8e010b42-a5fa-4caa-605f-6fecc1792fd9-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-_8e010b42-a5fa-4caa-605f-6fecc1792fda-fd29182f" class="rl-styleguide_label">heading-style-h5-32-37-bold</div>
                  <h2 class="heading-style-h5-32-37-bold">Heading-style-h5</h2>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd58-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd59-fd29182f" class="rl-styleguide_label">heading-style-h6</div>
                  <h2 class="heading-style-h6">Heading-style-h6</h2>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Other HTML Tags<br><span class="rl-styleguide_subheading-small">HTML tags define default text styles.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd63-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd64-fd29182f" class="rl-styleguide_label is-html-tag">All Paragraphs</div>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd68-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd69-fd29182f" class="rl-styleguide_label is-html-tag">All Links</div>
                  <a href="#">All Links</a>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd6d-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd6e-fd29182f" class="rl-styleguide_label is-html-tag">All Block Quotes</div>
                  <blockquote>Block Quote</blockquote>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd72-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd73-fd29182f" class="rl-styleguide_label is-html-tag">All Unordered Lists</div>
                  <ul role="list" class="w-list-unstyled">
                    <li>
                      <p>No bullet list</p>
                    </li>
                    <li>
                      <p>No bullet list</p>
                    </li>
                  </ul>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd7c-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd7d-fd29182f" class="rl-styleguide_label is-html-tag">All Unordered Lists</div>
                  <ul role="list">
                    <li>
                      <p>No bullet list</p>
                    </li>
                    <li>
                      <p>No bullet list</p>
                    </li>
                  </ul>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd86-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd87-fd29182f" class="rl-styleguide_label is-html-tag">All Ordered Lists</div>
                  <ol role="list">
                    <li>
                      <p>No bullet list</p>
                    </li>
                    <li>
                      <p>No bullet list</p>
                    </li>
                    <li>
                      <p>No bullet list</p>
                    </li>
                  </ol>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Text Sizes<br><span class="rl-styleguide_subheading-small">Text sizes classes when typography size doesn&#x27;t match the default HTML tag.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd99-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd9a-fd29182f" class="rl-styleguide_label">text-size-large</div>
                  <p class="text-size-large">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd9e-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdd9f-fd29182f" class="rl-styleguide_label">text-size-medium</div>
                  <p class="text-size-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdda3-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdda4-fd29182f" class="rl-styleguide_label">text-size-regular</div>
                  <p class="text-size-regular">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdda8-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdda9-fd29182f" class="rl-styleguide_label">text-size-small</div>
                  <p class="text-size-small">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddad-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddae-fd29182f" class="rl-styleguide_label">text-size-tiny</div>
                  <p class="text-size-tiny">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div id="w-node-f416fcb7-e714-bd7a-d295-711286c24610-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-f416fcb7-e714-bd7a-d295-711286c24611-fd29182f" class="rl-styleguide_label">text-size-18_16</div>
                  <p class="text-size-18_16">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Text Weights<br><span class="rl-styleguide_subheading-small">Text weight classes when typography weight doesn&#x27;t match the default HTML tag.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddb8-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddb9-fd29182f" class="rl-styleguide_label">text-weight-xbold</div>
                  <div class="text-weight-xbold">text-weight-xbold (800)</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddbd-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddbe-fd29182f" class="rl-styleguide_label">text-weight-bold</div>
                  <div class="text-weight-bold">text-weight-bold (700)</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddc2-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddc3-fd29182f" class="rl-styleguide_label">text-weight-semibold</div>
                  <div class="text-weight-semibold">text-weight-semibold (600)</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddc7-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddc8-fd29182f" class="rl-styleguide_label">text-weight-medium</div>
                  <div class="text-weight-medium">text-weight-medium (500)</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddcc-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddcd-fd29182f" class="rl-styleguide_label">text-weight-normal</div>
                  <div class="text-weight-normal">text-weight-normal (400)</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddd1-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddd2-fd29182f" class="rl-styleguide_label">text-weight-light</div>
                  <div class="text-weight-light">text-weight-light (300)</div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Text Styles<br><span class="rl-styleguide_subheading-small">Text style classes when typography style doesn&#x27;t match the default HTML tag.</span><br></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdddd-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddde-fd29182f" class="rl-styleguide_label">text-style-italic</div>
                  <div class="text-style-italic">text-style-italic</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdde2-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdde3-fd29182f" class="rl-styleguide_label">text-style-strikethrough</div>
                  <div class="text-style-strikethrough">text-style-strikethrough</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdde7-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdde8-fd29182f" class="rl-styleguide_label">text-style-allcaps</div>
                  <div class="text-style-allcaps">text-style-allcaps</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddec-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdded-fd29182f" class="rl-styleguide_label">text-style-nowrap</div>
                  <div class="text-style-nowrap">text-style-nowrap</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddf1-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddf2-fd29182f" class="rl-styleguide_label">text-style-quote</div>
                  <div class="text-style-quote">text-style-quote</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddf6-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddf7-fd29182f" class="rl-styleguide_label">text-style-link</div>
                  <div class="text-style-link">text-style-link</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddfb-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fddfc-fd29182f" class="rl-styleguide_label">text-style-2lines</div>
                  <div class="text-style-2lines">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde00-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde01-fd29182f" class="rl-styleguide_label">text-style-3lines</div>
                  <div class="text-style-3lines">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde05-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde06-fd29182f" class="rl-styleguide_label">text-style-muted</div>
                  <div class="text-style-muted">text-style-muted</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde0a-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde0b-fd29182f" class="rl-styleguide_label">text-style-tagline</div>
                  <div class="text-style-tagline">text-style-tagline</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde0f-fd29182f" class="w-layout-grid rl-styleguide_item-row hide">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde10-fd29182f" class="rl-styleguide_label">text-color-white</div>
                  <div class="background-color-black">
                    <div class="text-color-white">text-color-white</div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Text Alignment<br><span class="rl-styleguide_subheading-small">Text alignment classes when typography alignment doesn&#x27;t match the default HTML tag.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde1b-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde1c-fd29182f" class="rl-styleguide_label">text-align-left</div>
                  <div class="text-align-left">text-align-left</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde20-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde21-fd29182f" class="rl-styleguide_label">text-align-center</div>
                  <div class="text-align-center">text-align-center</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde25-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde26-fd29182f" class="rl-styleguide_label">text-align-right</div>
                  <div class="text-align-right">text-align-right</div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Rich Text</div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde2d-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde2e-fd29182f" class="rl-styleguide_label">text-rich-text</div>
                  <div class="text-rich-text w-richtext">
                    <h1>Heading 1</h1>
                    <h2>Heading 2</h2>
                    <h3>Heading 3</h3>
                    <h4>Heading 4</h4>
                    <h5>Heading 5</h5>
                    <h6>Heading 6</h6>
                    <blockquote>This is a block quote</blockquote>
                    <p>The rich text element allows you to create and format headings, paragraphs, blockquotes, images, and video all in one place instead of having to add and format them individually. Just double-click and easily create content.</p>
                    <p>
                      <a href="https://relume.io">This is a link inside of a rich text</a>
                    </p>
                    <ul role="list">
                      <li>List item</li>
                      <li>List item</li>
                      <li>List item</li>
                    </ul>
                    <ol start="" role="list">
                      <li>List item</li>
                      <li>List item</li>
                      <li>List item</li>
                    </ol>
                    <figure class="w-richtext-align-normal w-richtext-figure-type-image">
                      <div><img loading="lazy" src="images/Placeholder-Image.png" alt=""></div>
                      <figcaption>Caption goes here</figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </div>
            <div id="colors" class="rl-styleguide_colors">
              <div class="rl-styleguide_heading">Colors</div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Color Schemes<br><span class="rl-styleguide_subheading-small">Manage your colors easily with global color schemes simply adding the color scheme class to the section you want it applied to.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde60-fd29182f" class="w-layout-grid rl-styleguide_scheme-list">
                  <div class="rl-styleguide_scheme">
                    <div class="margin-bottom margin-xsmall">
                      <div class="rl-styleguide_label">color-scheme-1</div>
                    </div>
                    <div class="rl-styleguide_scheme-card">
                      <div class="color-scheme-1">
                        <div class="rl-styleguide_scheme-wrapper">
                          <div class="margin-bottom margin-xsmall">
                            <h5>Scheme 1</h5>
                          </div>
                          <div class="rl-styleguide_scheme-foreground">
                            <div class="rl-styleguide-accent">
                              <div class="icon-embed-xsmall w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                                </svg></div>
                            </div>
                            <p class="text-size-regular">Text color</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div id="UI-elements" class="rl-styleguide_ui-elements">
              <div class="rl-styleguide_heading">UI Elements</div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Buttons</div>
                <div class="w-layout-grid rl-styleguide_button-list">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde77-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde78-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde79-fd29182f" class="rl-styleguide_label">button</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde7b-fd29182f" class="button-group">
                      <a href="#" class="button-6 w-button">Button</a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde7e-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde7f-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde80-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-small</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde84-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-small w-button">Button</a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde87-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde88-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde89-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde8d-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary w-button">Button</a>
                    </div>
                  </div>
                  <div class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde91-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde92-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-small</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde98-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-small w-button">Button</a>
                    </div>
                  </div>
                  <div class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde9c-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fde9d-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-link</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdea1-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-link w-button">Button</a>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdea4-fd29182f">To use on a dark background, simple use the add-on class <span class="rl-styleguide_label">is-alternate</span></div>
                <div class="w-layout-grid rl-styleguide_button-list background-color-black">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdea9-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeaa-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeab-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeaf-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-alternate w-button">Button</a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeb2-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeb3-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeb4-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                      <div class="rl-styleguide_label">is-small</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeba-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-alternate is-small w-button">Button</a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdebd-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdebe-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdebf-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdec5-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-alternate w-button">Button</a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdec8-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdec9-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeca-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-small</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fded2-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-small is-alternate w-button">Button</a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fded5-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fded6-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fded7-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-link</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <a href="#" class="button-6 is-link is-alternate w-button">Button</a>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Buttons With Icons</div>
                <div class="w-layout-grid rl-styleguide_button-list">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdee3-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdee4-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdee5-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-icon</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdee9-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-icon w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeee-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdeef-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdef0-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-small</div>
                      <div class="rl-styleguide_label">is-icon</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdef6-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-small is-icon w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdefb-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdefc-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdefd-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-icon</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf03-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-icon w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf08-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf09-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf0a-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-small</div>
                      <div class="rl-styleguide_label">is-icon</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf12-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-small is-icon w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf18-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf19-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-link</div>
                      <div class="rl-styleguide_label">is-icon</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf1f-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-link is-icon w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_button-list background-color-black">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf25-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf26-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf27-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-icon</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf2d-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-icon is-alternate w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf32-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf33-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf34-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-small</div>
                      <div class="rl-styleguide_label">is-icon</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf3c-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-small is-icon is-alternate w-inline-block">
                        <div class="div-block-48">
                          <div class="text-block-15">Button</div>
                        </div>
                        <div class="div-block-47"></div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf41-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf42-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf43-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-icon</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf4b-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-icon is-alternate w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf50-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf51-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf52-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-secondary</div>
                      <div class="rl-styleguide_label">is-small</div>
                      <div class="rl-styleguide_label">is-icon</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf5c-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-secondary is-small is-icon is-alternate w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                  <div class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf62-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf63-fd29182f" class="rl-styleguide_label">button</div>
                      <div class="rl-styleguide_label">is-link</div>
                      <div class="rl-styleguide_label">is-icon</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf6b-fd29182f" class="button-group">
                      <a href="#" class="button-6 is-link is-icon is-alternate w-inline-block">
                        <div>Button</div>
                        <div class="icon-embed-xsmall w-embed"><svg width="currentWidth" height="currentHeight" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                          </svg></div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Other UI Elements</div>
                <div class="w-layout-grid rl-styleguide_button-list">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf74-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf75-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf76-fd29182f" class="rl-styleguide_label">tab-link</div>
                    </div>
                    <div class="tabs-menu-4">
                      <a href="#" class="tab-link w-inline-block">
                        <div>Monthly</div>
                      </a>
                      <a href="#" class="tab-link w-inline-block">
                        <div>Yearly</div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf7f-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf80-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf81-fd29182f" class="rl-styleguide_label">category-filter-link</div>
                    </div>
                    <div class="category-filter-menu">
                      <a href="#" class="category-filter-link w-inline-block">
                        <div>View all</div>
                      </a>
                      <a href="#" class="category-filter-link w-inline-block">
                        <div>Category one</div>
                      </a>
                    </div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf8a-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf8b-fd29182f" class="class-label-row">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdf8c-fd29182f" class="rl-styleguide_label">slider-arrow</div>
                    </div>
                    <a href="#" class="slider-arrow w-inline-block">
                      <div class="slider-arrow-icon_default w-embed"><svg width="100%" height="100%" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12.6893 7.25L6.96967 1.53033L8.03033 0.469666L15.5607 8L8.03033 15.5303L6.96967 14.4697L12.6893 8.75H0.5V7.25H12.6893Z" fill="currentColor"></path>
                        </svg></div>
                    </a>
                  </div>
                  <div class="hidden-ui-elements">
                    <div class="category-filter-menu is-center">
                      <a href="#" class="category-filter-link w-inline-block">
                        <div>View all</div>
                      </a>
                      <a href="#" class="category-filter-link w-inline-block">
                        <div>Category one</div>
                      </a>
                    </div>
                    <div class="slider-arrow is-bottom-previous">
                      <div class="slider-arrow-icon w-embed"><svg width="100%" height="100%" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.31066 8.75001L9.03033 14.4697L7.96967 15.5303L0.439339 8.00001L7.96967 0.469676L9.03033 1.53034L3.31066 7.25001L15.5 7.25L15.5 8.75L3.31066 8.75001Z" fill="currentColor"></path>
                        </svg></div>
                    </div>
                    <div class="slider-arrow is-bottom-next">
                      <div class="slider-arrow-icon_default w-embed"><svg width="100%" height="100%" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12.6893 7.25L6.96967 1.53033L8.03033 0.469666L15.5607 8L8.03033 15.5303L6.96967 14.4697L12.6893 8.75H0.5V7.25H12.6893Z" fill="currentColor"></path>
                        </svg></div>
                    </div>
                    <div class="slider-arrow is-centre-previous">
                      <div class="slider-arrow-icon w-embed"><svg width="100%" height="100%" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.31066 8.75001L9.03033 14.4697L7.96967 15.5303L0.439339 8.00001L7.96967 0.469676L9.03033 1.53034L3.31066 7.25001L15.5 7.25L15.5 8.75L3.31066 8.75001Z" fill="currentColor"></path>
                        </svg></div>
                    </div>
                    <div class="slider-arrow is-centre-next">
                      <div class="slider-arrow-icon_default w-embed"><svg width="100%" height="100%" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12.6893 7.25L6.96967 1.53033L8.03033 0.469666L15.5607 8L8.03033 15.5303L6.96967 14.4697L12.6893 8.75H0.5V7.25H12.6893Z" fill="currentColor"></path>
                        </svg></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Tags<br><span class="rl-styleguide_subheading-small">Linkable labels that categorize or highlight information on cards, products and posts</span></div>
                <div class="w-layout-grid rl-styleguide_button-list">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfa7-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfa8-fd29182f" class="class-label-row">
                      <div class="rl-styleguide_label">tag</div>
                    </div>
                    <div class="tag">Tag</div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfad-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfae-fd29182f" class="class-label-row">
                      <div class="rl-styleguide_label">tag</div>
                      <div class="rl-styleguide_label">is-text</div>
                    </div>
                    <div class="tag is-text">Tag</div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_button-list background-color-black">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfb6-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfb7-fd29182f" class="class-label-row">
                      <div class="rl-styleguide_label">tag</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div class="tag is-alternate">Tag</div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfbe-fd29182f" class="w-layout-grid rl-styleguide_item-row is-button-row">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfbf-fd29182f" class="class-label-row">
                      <div class="rl-styleguide_label">tag</div>
                      <div class="rl-styleguide_label">is-text</div>
                      <div class="rl-styleguide_label">is-alternate</div>
                    </div>
                    <div class="tag is-text is-alternate">Tag</div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Form Elements</div>
                <div class="rl-styleguide_form-wrapper">
                  <div class="form_component w-form">
                    <form id="email-form" name="email-form" data-name="Email Form" method="get" class="form_form" data-wf-page-id="6a2978f4eee6b8a5fd29182f" data-wf-element-id="dc319a85-be1c-d065-b141-7dd8035fdfcd">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfce-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfcf-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfd0-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfd1-fd29182f" class="rl-styleguide_label">form_field-label</div>
                          </div>
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfd3-fd29182f" class="class-label-row">
                            <div class="rl-styleguide_label">form_input</div>
                          </div>
                        </div>
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfd6-fd29182f" class="form_field-wrapper"><label for="node" class="form_field-label">.form_field-label</label><input class="form_input w-input" maxlength="256" name="field" data-name="" placeholder=".form_input" type="text" id="node"></div>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfda-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfdb-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfdc-fd29182f" class="class-label-row">
                            <div class="rl-styleguide_label">form_input</div>
                            <div class="rl-styleguide_label">is-text-area</div>
                          </div>
                        </div>
                        <div class="form_field-wrapper"><label for="field-3" class="form_field-label">.form_field-label</label><textarea id="Field-8" name="Field" maxlength="5000" data-name="Field" placeholder=".form_input.textarea" class="form_input is-text-area w-input"></textarea></div>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfe5-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfe6-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdfe7-fd29182f" class="class-label-row">
                            <div class="rl-styleguide_label">form_input</div>
                            <div class="rl-styleguide_label">is-select-input</div>
                          </div>
                        </div>
                        <div class="form_field-wrapper"><label for="field-4" class="form_field-label">.form_field-label</label><select id="Field-7" name="Field" data-name="Field" class="form_input is-select-input w-select">
                            <option value="">Select one...</option>
                            <option value="First">First Choice</option>
                            <option value="Second">Second Choice</option>
                            <option value="Third">Third Choice</option>
                          </select></div>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdff0-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdff1-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdff2-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdff3-fd29182f" class="rl-styleguide_label">form_checkbox</div>
                          </div>
                        </div><label class="w-checkbox form_checkbox">
                          <div class="w-checkbox-input w-checkbox-input--inputType-custom form_checkbox-icon"></div><input type="checkbox" name="checkbox-2" id="checkbox-2" data-name="Checkbox 2" style="opacity:0;position:absolute;z-index:-1"><span class="form_checkbox-label w-form-label" for="checkbox-2">Checkbox</span>
                        </label>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdff9-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdffa-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdffb-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fdffc-fd29182f" class="rl-styleguide_label">form_radio</div>
                          </div>
                        </div><label id="w-node-dc319a85-be1c-d065-b141-7dd8035fdffe-fd29182f" class="form_radio w-radio">
                          <div class="w-form-formradioinput w-form-formradioinput--inputType-custom form_radio-icon w-radio-input"></div><input type="radio" name="radio-2" id="radio-2" data-name="Radio 2" style="opacity:0;position:absolute;z-index:-1" value="Radio 2"><span class="form_radio-label w-form-label" for="radio-2">Radio</span>
                        </label>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe002-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe003-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe004-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe005-fd29182f" class="rl-styleguide_label">button</div>
                          </div>
                        </div><input type="submit" data-wait="Please wait..." id="w-node-dc319a85-be1c-d065-b141-7dd8035fe007-fd29182f" class="button-6 w-button" value="Submit">
                      </div>
                    </form>
                    <div class="form_message-success-wrapper w-form-done">
                      <div class="form_message-success">
                        <div>Thank you! Your submission has been received!</div>
                      </div>
                    </div>
                    <div class="form_message-error-wrapper w-form-fail">
                      <div class="form_message-error">
                        <div>Oops! Something went wrong while submitting the form.</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe010-fd29182f">To use Forms on a dark background, simply use the add-on class <span class="rl-styleguide_label">is-alternate</span></div>
                <div class="rl-styleguide_form-wrapper background-color-black">
                  <div class="form_component w-form">
                    <form id="email-form" name="email-form" data-name="Email Form" method="get" class="form_form" data-wf-page-id="6a2978f4eee6b8a5fd29182f" data-wf-element-id="dc319a85-be1c-d065-b141-7dd8035fe016">
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe017-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe018-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe019-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe01a-fd29182f" class="rl-styleguide_label">form_field-label</div>
                          </div>
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe01c-fd29182f" class="class-label-row">
                            <div class="rl-styleguide_label">form_input</div>
                          </div>
                        </div>
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe01f-fd29182f" class="form_field-wrapper"><label for="node" class="form_field-label is-alternate">.form_field-label</label><input class="form_input is-alternate w-input" maxlength="256" name="field" data-name="" placeholder=".form_input" type="text" id="node"></div>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe023-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe024-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe025-fd29182f" class="class-label-row">
                            <div class="rl-styleguide_label">form_input</div>
                            <div class="rl-styleguide_label">is-text-area</div>
                          </div>
                        </div>
                        <div class="form_field-wrapper"><label for="Field-5" class="form_field-label is-alternate">.form_field-label</label><textarea id="Field-5" name="Field" maxlength="5000" data-name="Field" placeholder=".form_input.textarea" class="form_input is-text-area is-alternate w-input"></textarea></div>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe02e-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe02f-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe030-fd29182f" class="class-label-row">
                            <div class="rl-styleguide_label">form_input</div>
                            <div class="rl-styleguide_label">is-select-input</div>
                          </div>
                        </div>
                        <div class="form_field-wrapper"><label for="field-4" class="form_field-label is-alternate">.form_field-label</label><select id="Field-6" name="Field" data-name="Field" class="form_input is-select-input is-alternate w-select">
                            <option value="">Select one...</option>
                            <option value="First">First Choice</option>
                            <option value="Second">Second Choice</option>
                            <option value="Third">Third Choice</option>
                          </select></div>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe039-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe03a-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe03b-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe03c-fd29182f" class="rl-styleguide_label">form_checkbox</div>
                          </div>
                        </div><label class="w-checkbox form_checkbox is-alternate">
                          <div class="w-checkbox-input w-checkbox-input--inputType-custom form_checkbox-icon is-alternate"></div><input type="checkbox" name="Checkbox" id="Checkbox" data-name="Checkbox" style="opacity:0;position:absolute;z-index:-1"><span class="form_checkbox-label w-form-label" for="Checkbox">Checkbox</span>
                        </label>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe042-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe043-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe044-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe045-fd29182f" class="rl-styleguide_label">form_radio</div>
                          </div>
                        </div><label id="w-node-dc319a85-be1c-d065-b141-7dd8035fe047-fd29182f" class="form_radio is-alternate w-radio">
                          <div class="w-form-formradioinput w-form-formradioinput--inputType-custom form_radio-icon is-alternate w-radio-input"></div><input type="radio" name="Radio" id="Radio-3" data-name="Radio" style="opacity:0;position:absolute;z-index:-1" value="Radio"><span class="form_radio-label w-form-label" for="Radio-3">Radio</span>
                        </label>
                      </div>
                      <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe04b-fd29182f" class="w-layout-grid rl-styleguide_item-row">
                        <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe04c-fd29182f" class="class-label-column">
                          <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe04d-fd29182f" class="class-label-row">
                            <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe04e-fd29182f" class="rl-styleguide_label">button</div>
                          </div>
                        </div><input type="submit" data-wait="Please wait..." id="w-node-dc319a85-be1c-d065-b141-7dd8035fe050-fd29182f" class="button-6 is-alternate w-button" value="Submit">
                      </div>
                    </form>
                    <div class="form_message-success-wrapper w-form-done">
                      <div class="form_message-success">
                        <div>Thank you! Your submission has been received!</div>
                      </div>
                    </div>
                    <div class="form_message-error-wrapper w-form-fail">
                      <div class="form_message-error">
                        <div>Oops! Something went wrong while submitting the form.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Icons (Image)</div>
                <div class="rl-styleguide_icons-list">
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-xxsmall</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-height-xxsmall">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-xsmall</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-height-xsmall">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-small</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/6294195f2d0c46815fb2259c_icon.svg" alt="" class="icon-height-small">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-medium</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-height-medium">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-large</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-height-large">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-xlarge</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-height-xlarge">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-height-custom1</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-height-custom1">
                  </div>
                </div>
                <div class="rl-styleguide_icons-list">
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-xxsmall</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-xxsmall">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-xsmall</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-xsmall">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-small</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-small">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-medium</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-medium">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-large</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-large">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-xlarge</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-xlarge">
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-1x1-custom1</p><img loading="lazy" src="https://uploads-ssl.webflow.com/624380709031623bfe4aee60/624380709031626fc14aee84_icon.svg" alt="" class="icon-1x1-custom1">
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Icons (HTML Embed)<br><span class="rl-styleguide_subheading-small">HTML embed icons enable you to control icon color on hover.</span><br></div>
                <div class="rl-styleguide_icons-list">
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-xxsmall</p>
                    <div class="icon-embed-xxsmall w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-xsmall</p>
                    <div class="icon-embed-xsmall w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-small</p>
                    <div class="icon-embed-small w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-medium</p>
                    <div class="icon-embed-medium w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-large</p>
                    <div class="icon-embed-large w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-xlarge</p>
                    <div class="icon-embed-xlarge w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                  <div class="rl-styleguide_item">
                    <p class="rl-styleguide_label">icon-embed-custom1</p>
                    <div class="icon-embed-custom1 w-embed"><svg width="100%" height="100%" viewbox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.73 7.12L20.59 6.87C20.4094 6.56769 20.1547 6.31643 19.85 6.14L13.14 2.27C12.8362 2.09375 12.4913 2.00062 12.14 2H11.85C11.4987 2.00062 11.1538 2.09375 10.85 2.27L4.14 6.15C3.83697 6.32526 3.58526 6.57697 3.41 6.88L3.27 7.13C3.09375 7.43384 3.00062 7.77874 3 8.13V15.88C3.00062 16.2313 3.09375 16.5762 3.27 16.88L3.41 17.13C3.58979 17.4295 3.84049 17.6802 4.14 17.86L10.86 21.73C11.1623 21.9099 11.5082 22.0033 11.86 22H12.14C12.4913 21.9994 12.8362 21.9063 13.14 21.73L19.85 17.85C20.156 17.6787 20.4087 17.426 20.58 17.12L20.73 16.87C20.9041 16.5653 20.9971 16.221 21 15.87V8.12C20.9994 7.76874 20.9063 7.42384 20.73 7.12ZM11.85 4H12.14L18 7.38L12 10.84L6 7.38L11.85 4ZM13 19.5L18.85 16.12L19 15.87V9.11L13 12.58V19.5Z" fill="currentColor"></path>
                      </svg></div>
                  </div>
                </div>
              </div>
            </div>
            <div id="radius" class="rl-styleguide_borders">
              <div class="rl-styleguide_heading">Radius</div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Large<br>‍<span class="rl-styleguide_subheading-small">Large radius is applied to elements which are 1 or 2 columns in width.</span></div>
                <div class="w-layout-grid rl-styleguide_radius-large-list">
                  <div class="rl-styleguide_radius-large"></div>
                  <div class="rl-styleguide_radius-large"></div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Medium<br>‍<span class="rl-styleguide_subheading-small">Medium radius is applied to elements which are between 2 and 3 columns in width.</span></div>
                <div class="w-layout-grid rl-styleguide_radius-medium-list">
                  <div class="rl-styleguide_radius-medium"></div>
                  <div class="rl-styleguide_radius-medium"></div>
                  <div class="rl-styleguide_radius-medium"></div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Small<br>‍<span class="rl-styleguide_subheading-small">Small radius is applied to elements which are smaller than 4 columns in width.</span></div>
                <div class="w-layout-grid rl-styleguide_radius-small-list">
                  <div class="rl-styleguide_radius-small"></div>
                  <div class="rl-styleguide_radius-small"></div>
                  <div class="rl-styleguide_radius-small"></div>
                  <div class="rl-styleguide_radius-small"></div>
                  <div class="rl-styleguide_radius-small"></div>
                  <div class="rl-styleguide_radius-small"></div>
                </div>
              </div>
            </div>
            <div id="effects" class="rl-styleguide_effects">
              <div class="rl-styleguide_heading">Effects</div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Box Shadows<br>‍<span class="rl-styleguide_subheading-small">Shadows allow you to add depth and realism to designs by positioning elements on a z-axis.</span></div>
                <div class="w-layout-grid rl-styleguide_shadows-list">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0eb-fd29182f" class="shadow-xxsmall">
                    <div class="rl-styleguide_label">shadow-xxsmall</div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0ee-fd29182f" class="rl-styleguide_empty-space"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0ef-fd29182f" class="shadow-xsmall">
                    <div class="rl-styleguide_label">shadow-xsmall</div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0f2-fd29182f" class="rl-styleguide_empty-space"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0f3-fd29182f" class="shadow-small">
                    <div class="rl-styleguide_label">shadow-small</div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0f6-fd29182f" class="rl-styleguide_empty-space"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0f7-fd29182f" class="shadow-medium">
                    <div class="rl-styleguide_label">shadow-medium</div>
                    <div class="rl-styleguide_empty-space"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0fb-fd29182f" class="shadow-large">
                    <div class="rl-styleguide_label">shadow-large</div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0fe-fd29182f" class="rl-styleguide_empty-space"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe0ff-fd29182f" class="shadow-xlarge">
                    <div class="rl-styleguide_label">shadow-xlarge</div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe102-fd29182f" class="rl-styleguide_empty-space"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe103-fd29182f" class="shadow-xxlarge">
                    <div class="rl-styleguide_label">shadow-xxlarge</div>
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe106-fd29182f" class="rl-styleguide_empty-space"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="rl-styleguide_classes">
            <div id="structure-classes" class="rl-styleguide_structure">
              <div class="rl-styleguide_heading">Structure Classes</div>
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe10b-fd29182f" class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading is-text-small"><span>Defined and flexible core structure we can use on all or most pages.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe10f-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe110-fd29182f" class="rl-styleguide_label">page-wrapper</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe112-fd29182f" class="page-wrapper">
                    <div class="rl-styleguide_empty-box pointer-events-off"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe114-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe115-fd29182f" class="rl-styleguide_label">main-wrapper</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe117-fd29182f" class="main-wrapper">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe119-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe11a-fd29182f" class="rl-styleguide_label">container-small</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe11c-fd29182f" class="container-small">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe11e-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe11f-fd29182f" class="rl-styleguide_label">container-medium</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe121-fd29182f" class="container-medium">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe123-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe124-fd29182f" class="rl-styleguide_label">container-large</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe126-fd29182f" class="container-large">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe128-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe129-fd29182f" class="rl-styleguide_label">padding-global</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe12b-fd29182f" class="padding-global-3">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe133-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe134-fd29182f" class="rl-styleguide_label">padding-section-small</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe136-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe137-fd29182f" class="padding-section-small">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe139-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe13a-fd29182f" class="rl-styleguide_label">padding-section-medium</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe13c-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe13d-fd29182f" class="padding-section-medium">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe13f-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe140-fd29182f" class="rl-styleguide_label">padding-section-large</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe142-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe143-fd29182f" class="padding-section-large">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe145-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe146-fd29182f" class="rl-styleguide_label">button-group</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe148-fd29182f" class="button-group">
                    <div class="rl-styleguide_empty-box"></div>
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="rl-styleguide_max-width">
              <div class="rl-styleguide_heading">Max Widths</div>
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe14e-fd29182f" class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading is-text-small">Use the max-width CSS property to contain inner content to a maximum width.</div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe151-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe152-fd29182f" class="rl-styleguide_label">max-width-full</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe154-fd29182f" class="max-width-full">
                    <div class="rl-styleguide_empty-box pointer-events-off"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe156-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe157-fd29182f" class="rl-styleguide_label">max-width-full-tablet</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe159-fd29182f" class="max-width-full-tablet">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe15b-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe15c-fd29182f" class="rl-styleguide_label">max-width-full-mobile-landscape</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe15e-fd29182f" class="max-width-full-mobile-landscape">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe160-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe161-fd29182f" class="rl-styleguide_label">max-width-full-mobile-portrait</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe163-fd29182f" class="max-width-full-mobile-portrait">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe165-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe166-fd29182f" class="rl-styleguide_label">max-width-xxlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe168-fd29182f" class="max-width-xxlarge">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe16a-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe16b-fd29182f" class="rl-styleguide_label">max-width-xlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe16d-fd29182f" class="max-width-xlarge">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe16f-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe170-fd29182f" class="rl-styleguide_label">max-width-large</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe172-fd29182f" class="max-width-large">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe174-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe175-fd29182f" class="rl-styleguide_label">max-width-medium</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe177-fd29182f" class="max-width-medium">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe179-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe17a-fd29182f" class="rl-styleguide_label">max-width-small</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe17c-fd29182f" class="max-width-small">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe17e-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe17f-fd29182f" class="rl-styleguide_label">max-width-xsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe181-fd29182f" class="max-width-xsmall">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe183-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe184-fd29182f" class="rl-styleguide_label">max-width-xxsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe186-fd29182f" class="max-width-xxsmall">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="rl-styleguide_paddings">
              <div class="rl-styleguide_heading">Paddings</div>
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe18b-fd29182f" class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Direction Classes</div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe18f-fd29182f" class="rl-styleguide_label">padding-bottom</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe191-fd29182f" class="padding-bottom">
                    <div class="rl-styleguide_empty-box pointer-events-off"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe194-fd29182f" class="rl-styleguide_label">padding-top</div>
                  <div class="padding-top">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe199-fd29182f" class="rl-styleguide_label">padding-vertical</div>
                  <div class="padding-vertical">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe19e-fd29182f" class="rl-styleguide_label">padding-horizontal</div>
                  <div class="padding-horizontal">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1a3-fd29182f" class="rl-styleguide_label">padding-left</div>
                  <div class="padding-left">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1a8-fd29182f" class="rl-styleguide_label">padding-right</div>
                  <div class="padding-right">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Size Classes</div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1af-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b0-fd29182f" class="rl-styleguide_label">padding-0</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b2-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b3-fd29182f" class="padding-0">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b5-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b6-fd29182f" class="rl-styleguide_label">padding-tiny</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b8-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1b9-fd29182f" class="padding-tiny">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1bb-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1bc-fd29182f" class="rl-styleguide_label">padding-xxsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1be-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1bf-fd29182f" class="padding-xxsmall">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1c1-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1c2-fd29182f" class="rl-styleguide_label">padding-xsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1c4-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1c5-fd29182f" class="padding-xsmall">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1c7-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1c8-fd29182f" class="rl-styleguide_label">padding-small</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1ca-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1cb-fd29182f" class="padding-small">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1cd-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1ce-fd29182f" class="rl-styleguide_label">padding-medium</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d0-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d1-fd29182f" class="padding-medium">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d3-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d4-fd29182f" class="rl-styleguide_label">padding-large</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d6-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d7-fd29182f" class="padding-large">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1d9-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1da-fd29182f" class="rl-styleguide_label">padding-xlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1dc-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1dd-fd29182f" class="padding-xlarge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1df-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e0-fd29182f" class="rl-styleguide_label">padding-xxlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e2-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e3-fd29182f" class="padding-xxlarge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e5-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e6-fd29182f" class="rl-styleguide_label">padding-huge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e8-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1e9-fd29182f" class="padding-huge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1eb-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1ec-fd29182f" class="rl-styleguide_label">padding-xhuge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1ee-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1ef-fd29182f" class="padding-xhuge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1f1-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1f2-fd29182f" class="rl-styleguide_label">padding-xxhuge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1f4-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1f5-fd29182f" class="padding-xxhuge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1f7-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1f8-fd29182f" class="rl-styleguide_label">padding-custom1</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1fa-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1fb-fd29182f" class="padding-custom1">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1fd-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe1fe-fd29182f" class="rl-styleguide_label">padding-custom2</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe200-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe201-fd29182f" class="padding-custom2">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe203-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe204-fd29182f" class="rl-styleguide_label">padding-custom3</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe206-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe207-fd29182f" class="padding-custom3">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="rl-styleguide_margins">
              <div class="rl-styleguide_heading">Margins</div>
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe20c-fd29182f" class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Direction Classes</div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe210-fd29182f" class="rl-styleguide_label">margin-bottom</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe212-fd29182f" class="margin-bottom">
                    <div class="rl-styleguide_empty-box pointer-events-off"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe215-fd29182f" class="rl-styleguide_label">margin-top</div>
                  <div class="margin-top">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe21a-fd29182f" class="rl-styleguide_label">margin-vertical</div>
                  <div class="margin-vertical">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe21f-fd29182f" class="rl-styleguide_label">margin-horizontal</div>
                  <div class="margin-horizontal">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe224-fd29182f" class="rl-styleguide_label">margin-left</div>
                  <div class="margin-left">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe229-fd29182f" class="rl-styleguide_label">margin-right</div>
                  <div class="margin-right">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
              </div>
              <div class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Size Classes</div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe230-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe231-fd29182f" class="rl-styleguide_label">margin-0</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe233-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe234-fd29182f" class="margin-0">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe236-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe237-fd29182f" class="rl-styleguide_label">margin-tiny</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe239-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe23a-fd29182f" class="margin-tiny">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe23c-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe23d-fd29182f" class="rl-styleguide_label">margin-xxsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe23f-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe240-fd29182f" class="margin-xxsmall">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe242-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe243-fd29182f" class="rl-styleguide_label">margin-xsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe245-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe246-fd29182f" class="margin-xsmall">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe248-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe249-fd29182f" class="rl-styleguide_label">margin-small</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe24b-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe24c-fd29182f" class="margin-small">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe24e-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe24f-fd29182f" class="rl-styleguide_label">margin-medium</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe251-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe252-fd29182f" class="margin-medium">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe254-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe255-fd29182f" class="rl-styleguide_label">margin-large</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe257-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe258-fd29182f" class="margin-large">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe25a-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe25b-fd29182f" class="rl-styleguide_label">margin-xlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe25d-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe25e-fd29182f" class="margin-xlarge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe260-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe261-fd29182f" class="rl-styleguide_label">margin-xxlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe263-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe264-fd29182f" class="margin-xxlarge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe266-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe267-fd29182f" class="rl-styleguide_label">margin-huge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe269-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe26a-fd29182f" class="margin-huge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe26c-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe26d-fd29182f" class="rl-styleguide_label">margin-xhuge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe26f-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe270-fd29182f" class="margin-xhuge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe272-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe273-fd29182f" class="rl-styleguide_label">margin-xxhuge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe275-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe276-fd29182f" class="margin-xxhuge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe278-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe279-fd29182f" class="rl-styleguide_label">margin-custom1</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe27b-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe27c-fd29182f" class="margin-custom1">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe27e-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe27f-fd29182f" class="rl-styleguide_label">margin-custom2</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe281-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe282-fd29182f" class="margin-custom2">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe284-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe285-fd29182f" class="rl-styleguide_label">margin-custom3</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe287-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe288-fd29182f" class="margin-custom3">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="rl-styleguide_spacers">
              <div class="rl-styleguide_heading">Spacers</div>
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe28d-fd29182f" class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading">Unified spacer system for the project.</div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe290-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe291-fd29182f" class="rl-styleguide_label">spacer-tiny</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe293-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe294-fd29182f" class="spacer-tiny">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe296-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe297-fd29182f" class="rl-styleguide_label">spacer-xxsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe299-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe29a-fd29182f" class="spacer-xxsmall">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe29c-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe29d-fd29182f" class="rl-styleguide_label">spacer-xsmall</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe29f-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a0-fd29182f" class="spacer-xsmall">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a2-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a3-fd29182f" class="rl-styleguide_label">spacer-small</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a5-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a6-fd29182f" class="spacer-small">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a8-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2a9-fd29182f" class="rl-styleguide_label">spacer-medium</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2ab-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2ac-fd29182f" class="spacer-medium">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2ae-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2af-fd29182f" class="rl-styleguide_label">spacer-large</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2b1-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2b2-fd29182f" class="spacer-large">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2b4-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2b5-fd29182f" class="rl-styleguide_label">spacer-xlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2b7-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2b8-fd29182f" class="spacer-xlarge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2ba-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2bb-fd29182f" class="rl-styleguide_label">spacer-xxlarge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2bd-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2be-fd29182f" class="spacer-xxlarge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c0-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c1-fd29182f" class="rl-styleguide_label">spacer-huge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c3-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c4-fd29182f" class="spacer-huge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c6-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c7-fd29182f" class="rl-styleguide_label">spacer-xhuge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2c9-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2ca-fd29182f" class="spacer-xhuge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2cc-fd29182f" class="w-layout-grid rl-styleguide_item is-stretch">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2cd-fd29182f" class="rl-styleguide_label">spacer-xxhuge</div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2cf-fd29182f" class="rl-styleguide_spacing">
                    <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe2d0-fd29182f" class="spacer-xxhuge">
                      <div class="rl-styleguide_empty-box"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="rl-styleguide_spacing-all">
              <div class="rl-styleguide_spacing-sizes">
                <div class="padding-0"></div>
                <div class="padding-tiny"></div>
                <div class="padding-xxsmall"></div>
                <div class="padding-xsmall"></div>
                <div class="padding-small"></div>
                <div class="padding-medium"></div>
                <div class="padding-large"></div>
                <div class="padding-xlarge"></div>
                <div class="padding-xxlarge"></div>
                <div class="padding-huge"></div>
                <div class="padding-xhuge"></div>
                <div class="padding-xxhuge"></div>
                <div class="padding-custom1"></div>
                <div class="padding-custom2"></div>
                <div class="padding-custom3"></div>
                <div class="margin-0"></div>
                <div class="margin-tiny"></div>
                <div class="margin-xxsmall"></div>
                <div class="margin-xsmall"></div>
                <div class="margin-small"></div>
                <div class="margin-medium"></div>
                <div class="margin-large"></div>
                <div class="margin-xlarge"></div>
                <div class="margin-xxlarge"></div>
                <div class="margin-huge"></div>
                <div class="margin-xhuge"></div>
                <div class="margin-xxhuge"></div>
                <div class="margin-custom1"></div>
                <div class="margin-custom2"></div>
                <div class="margin-custom3"></div>
              </div>
              <div class="rl-styleguide_spacing-directions">
                <div class="stylesystem_padding-top">
                  <div class="padding-top"></div>
                  <div class="padding-top padding-0"></div>
                  <div class="padding-top padding-tiny"></div>
                  <div class="padding-top padding-xxsmall"></div>
                  <div class="padding-top padding-xsmall"></div>
                  <div class="padding-top padding-small"></div>
                  <div class="padding-top padding-medium"></div>
                  <div class="padding-top padding-large"></div>
                  <div class="padding-top padding-xlarge"></div>
                  <div class="padding-top padding-xxlarge"></div>
                  <div class="padding-top padding-huge"></div>
                  <div class="padding-top padding-xhuge"></div>
                  <div class="padding-top padding-xxhuge"></div>
                  <div class="padding-top padding-custom1"></div>
                  <div class="padding-top padding-custom2"></div>
                  <div class="padding-top padding-custom3"></div>
                </div>
                <div class="stylesystem_padding-bottom">
                  <div class="padding-bottom"></div>
                  <div class="padding-bottom padding-0"></div>
                  <div class="padding-bottom padding-tiny"></div>
                  <div class="padding-bottom padding-xxsmall"></div>
                  <div class="padding-bottom padding-xsmall"></div>
                  <div class="padding-bottom padding-small"></div>
                  <div class="padding-bottom padding-medium"></div>
                  <div class="padding-bottom padding-large"></div>
                  <div class="padding-bottom padding-xlarge"></div>
                  <div class="padding-bottom padding-xxlarge"></div>
                  <div class="padding-bottom padding-huge"></div>
                  <div class="padding-bottom padding-xhuge"></div>
                  <div class="padding-bottom padding-xxhuge"></div>
                  <div class="padding-bottom padding-custom1"></div>
                  <div class="padding-bottom padding-custom2"></div>
                  <div class="padding-bottom padding-custom3"></div>
                </div>
                <div class="stylesystem_padding-left">
                  <div class="padding-left"></div>
                  <div class="padding-left padding-0"></div>
                  <div class="padding-left padding-tiny"></div>
                  <div class="padding-left padding-xxsmall"></div>
                  <div class="padding-left padding-xsmall"></div>
                  <div class="padding-left padding-small"></div>
                  <div class="padding-left padding-medium"></div>
                  <div class="padding-left padding-large"></div>
                  <div class="padding-left padding-xlarge"></div>
                  <div class="padding-left padding-xxlarge"></div>
                  <div class="padding-left padding-huge"></div>
                  <div class="padding-left padding-xhuge"></div>
                  <div class="padding-left padding-xxhuge"></div>
                  <div class="padding-left padding-custom1"></div>
                  <div class="padding-left padding-custom2"></div>
                  <div class="padding-left padding-custom3"></div>
                </div>
                <div class="stylesystem_padding-right">
                  <div class="padding-right"></div>
                  <div class="padding-right padding-0"></div>
                  <div class="padding-right padding-tiny"></div>
                  <div class="padding-right padding-xxsmall"></div>
                  <div class="padding-right padding-xsmall"></div>
                  <div class="padding-right padding-small"></div>
                  <div class="padding-right padding-medium"></div>
                  <div class="padding-right padding-large"></div>
                  <div class="padding-right padding-xlarge"></div>
                  <div class="padding-right padding-xxlarge"></div>
                  <div class="padding-right padding-huge"></div>
                  <div class="padding-right padding-xhuge"></div>
                  <div class="padding-right padding-xxhuge"></div>
                  <div class="padding-right padding-custom1"></div>
                  <div class="padding-right padding-custom2"></div>
                  <div class="padding-right padding-custom3"></div>
                </div>
                <div class="stylesystem_padding-vertical">
                  <div class="padding-vertical"></div>
                  <div class="padding-vertical padding-0"></div>
                  <div class="padding-vertical padding-tiny"></div>
                  <div class="padding-vertical padding-xxsmall"></div>
                  <div class="padding-vertical padding-xsmall"></div>
                  <div class="padding-vertical padding-small"></div>
                  <div class="padding-vertical padding-medium"></div>
                  <div class="padding-vertical padding-large"></div>
                  <div class="padding-vertical padding-xlarge"></div>
                  <div class="padding-vertical padding-xxlarge"></div>
                  <div class="padding-vertical padding-huge"></div>
                  <div class="padding-vertical padding-xhuge"></div>
                  <div class="padding-vertical padding-xxhuge"></div>
                  <div class="padding-vertical padding-custom1"></div>
                  <div class="padding-vertical padding-custom2"></div>
                  <div class="padding-vertical padding-custom3"></div>
                </div>
                <div class="stylesystem_padding-horizontal">
                  <div class="padding-horizontal"></div>
                  <div class="padding-horizontal padding-0"></div>
                  <div class="padding-horizontal padding-tiny"></div>
                  <div class="padding-horizontal padding-xxsmall"></div>
                  <div class="padding-horizontal padding-xsmall"></div>
                  <div class="padding-horizontal padding-small"></div>
                  <div class="padding-horizontal padding-medium"></div>
                  <div class="padding-horizontal padding-large"></div>
                  <div class="padding-horizontal padding-xlarge"></div>
                  <div class="padding-horizontal padding-xxlarge"></div>
                  <div class="padding-horizontal padding-huge"></div>
                  <div class="padding-horizontal padding-xhuge"></div>
                  <div class="padding-horizontal padding-xxhuge"></div>
                  <div class="padding-horizontal padding-custom1"></div>
                  <div class="padding-horizontal padding-custom2"></div>
                  <div class="padding-horizontal padding-custom3"></div>
                </div>
                <div class="stylesystem_margin-top">
                  <div class="margin-top"></div>
                  <div class="margin-top margin-0"></div>
                  <div class="margin-top margin-tiny"></div>
                  <div class="margin-top margin-xxsmall"></div>
                  <div class="margin-top margin-xsmall"></div>
                  <div class="margin-top margin-small"></div>
                  <div class="margin-top margin-medium"></div>
                  <div class="margin-top margin-large"></div>
                  <div class="margin-top margin-xlarge"></div>
                  <div class="margin-top margin-xxlarge"></div>
                  <div class="margin-top margin-huge"></div>
                  <div class="margin-top margin-xhuge"></div>
                  <div class="margin-top margin-xxhuge"></div>
                  <div class="margin-top margin-custom1"></div>
                  <div class="margin-top margin-custom2"></div>
                  <div class="margin-top margin-custom3"></div>
                </div>
                <div class="stylesystem_margin-bottom">
                  <div class="margin-bottom"></div>
                  <div class="margin-bottom margin-0"></div>
                  <div class="margin-bottom margin-tiny"></div>
                  <div class="margin-bottom margin-xxsmall"></div>
                  <div class="margin-bottom margin-xsmall"></div>
                  <div class="margin-bottom margin-small"></div>
                  <div class="margin-bottom margin-medium"></div>
                  <div class="margin-bottom margin-large"></div>
                  <div class="margin-bottom margin-xlarge"></div>
                  <div class="margin-bottom margin-xxlarge"></div>
                  <div class="margin-bottom margin-huge"></div>
                  <div class="margin-bottom margin-xhuge"></div>
                  <div class="margin-bottom margin-xxhuge"></div>
                  <div class="margin-bottom margin-custom1"></div>
                  <div class="margin-bottom margin-custom2"></div>
                  <div class="margin-bottom margin-custom3"></div>
                </div>
                <div class="stylesystem_margin-left">
                  <div class="margin-left"></div>
                  <div class="margin-left margin-0"></div>
                  <div class="margin-left margin-tiny"></div>
                  <div class="margin-left margin-xxsmall"></div>
                  <div class="margin-left margin-xsmall"></div>
                  <div class="margin-left margin-small"></div>
                  <div class="margin-left margin-medium"></div>
                  <div class="margin-left margin-large"></div>
                  <div class="margin-left margin-xlarge"></div>
                  <div class="margin-left margin-xxlarge"></div>
                  <div class="margin-left margin-huge"></div>
                  <div class="margin-left margin-xhuge"></div>
                  <div class="margin-left margin-xxhuge"></div>
                  <div class="margin-left margin-custom1"></div>
                  <div class="margin-left margin-custom2"></div>
                  <div class="margin-left margin-custom3"></div>
                </div>
                <div class="stylesystem_margin-right">
                  <div class="margin-right"></div>
                  <div class="margin-right margin-0"></div>
                  <div class="margin-right margin-tiny"></div>
                  <div class="margin-right margin-xxsmall"></div>
                  <div class="margin-right margin-xsmall"></div>
                  <div class="margin-right margin-small"></div>
                  <div class="margin-right margin-medium"></div>
                  <div class="margin-right margin-large"></div>
                  <div class="margin-right margin-xlarge"></div>
                  <div class="margin-right margin-xxlarge"></div>
                  <div class="margin-right margin-huge"></div>
                  <div class="margin-right margin-xhuge"></div>
                  <div class="margin-right margin-xxhuge"></div>
                  <div class="margin-right margin-custom1"></div>
                  <div class="margin-right margin-custom2"></div>
                  <div class="margin-right margin-custom3"></div>
                </div>
                <div class="stylesystem_margin-vertical">
                  <div class="margin-vertical"></div>
                  <div class="margin-vertical margin-0"></div>
                  <div class="margin-vertical margin-tiny"></div>
                  <div class="margin-vertical margin-xxsmall"></div>
                  <div class="margin-vertical margin-xsmall"></div>
                  <div class="margin-vertical margin-small"></div>
                  <div class="margin-vertical margin-medium"></div>
                  <div class="margin-vertical margin-large"></div>
                  <div class="margin-vertical margin-xlarge"></div>
                  <div class="margin-vertical margin-xxlarge"></div>
                  <div class="margin-vertical margin-huge"></div>
                  <div class="margin-vertical margin-xhuge"></div>
                  <div class="margin-vertical margin-xxhuge"></div>
                  <div class="margin-vertical margin-custom1"></div>
                  <div class="margin-vertical margin-custom2"></div>
                  <div class="margin-vertical margin-custom3"></div>
                </div>
                <div class="stylesystem_margin-horizontal">
                  <div class="margin-horizontal"></div>
                  <div class="margin-horizontal margin-0"></div>
                  <div class="margin-horizontal margin-tiny"></div>
                  <div class="margin-horizontal margin-xxsmall"></div>
                  <div class="margin-horizontal margin-xsmall"></div>
                  <div class="margin-horizontal margin-small"></div>
                  <div class="margin-horizontal margin-medium"></div>
                  <div class="margin-horizontal margin-large"></div>
                  <div class="margin-horizontal margin-xlarge"></div>
                  <div class="margin-horizontal margin-xxlarge"></div>
                  <div class="margin-horizontal margin-huge"></div>
                  <div class="margin-horizontal margin-xhuge"></div>
                  <div class="margin-horizontal margin-xxhuge"></div>
                  <div class="margin-horizontal margin-custom1"></div>
                  <div class="margin-horizontal margin-custom2"></div>
                  <div class="margin-horizontal margin-custom3"></div>
                </div>
              </div>
            </div>
            <div class="rl-styleguide_utility-classes">
              <div class="rl-styleguide_heading">Utility Classes</div>
              <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3c2-fd29182f" class="w-layout-grid rl-styleguide_list">
                <div class="rl-styleguide_subheading"><span class="rl-styleguide_subheading-small">Useful utility classes we like to use in most of our projects to build faster.</span></div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3c6-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3c7-fd29182f" class="rl-styleguide_label">hide</div>
                  <div class="hide">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3cb-fd29182f">This element is hidden</div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3cd-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3ce-fd29182f" class="rl-styleguide_label">hide-tablet</div>
                  <div class="hide-tablet">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3d2-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3d3-fd29182f" class="rl-styleguide_label">hide-mobile-portrait</div>
                  <div class="hide-mobile-portrait">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3d7-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3d8-fd29182f" class="rl-styleguide_label">hide-mobile-landscape</div>
                  <div class="hide-mobile-landscape">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3dc-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3dd-fd29182f" class="rl-styleguide_label">overflow-visible</div>
                  <div class="overflow-visible">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3e1-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3e2-fd29182f" class="rl-styleguide_label">overflow-hidden</div>
                  <div class="overflow-hidden">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3e6-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3e7-fd29182f" class="rl-styleguide_label">overflow-auto</div>
                  <div class="overflow-auto">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3eb-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3ec-fd29182f" class="rl-styleguide_label">overflow-scroll</div>
                  <div class="overflow-scroll">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3f0-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3f1-fd29182f" class="rl-styleguide_label">pointer-events-auto</div>
                  <div class="pointer-events-auto">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3f5-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3f6-fd29182f" class="rl-styleguide_label">pointer-events-none</div>
                  <div class="pointer-events-none">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3fa-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3fb-fd29182f" class="rl-styleguide_label">layer</div>
                  <div class="layer hide"></div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3fe-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe3ff-fd29182f" class="rl-styleguide_label">spacing-clean</div>
                  <div class="spacing-clean">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe403-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe404-fd29182f" class="rl-styleguide_label">align-center</div>
                  <div class="align-center">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe408-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe409-fd29182f" class="rl-styleguide_label">z-index-1</div>
                  <div class="z-index-1">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe40d-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe40e-fd29182f" class="rl-styleguide_label">z-index-2</div>
                  <div class="z-index-2">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe412-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe413-fd29182f" class="rl-styleguide_label">display-inlineflex</div>
                  <div class="display-inlineflex">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe417-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe418-fd29182f" class="rl-styleguide_label">margin-top-auto</div>
                  <div class="margin-top-auto">
                    <div class="rl-styleguide_empty-box"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe41c-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe41d-fd29182f" class="rl-styleguide_label">aspect-ratio-square</div>
                  <div class="aspect-ratio-square">
                    <div class="rl-styleguide_ratio-bg"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe421-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe422-fd29182f" class="rl-styleguide_label">aspect-ratio-portrait</div>
                  <div class="aspect-ratio-portrait">
                    <div class="rl-styleguide_ratio-bg"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe426-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe427-fd29182f" class="rl-styleguide_label">aspect-ratio-landscape</div>
                  <div class="aspect-ratio-landscape">
                    <div class="rl-styleguide_ratio-bg"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe42b-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe42c-fd29182f" class="rl-styleguide_label">aspect-ratio-widescreen</div>
                  <div class="aspect-ratio-widescreen">
                    <div class="rl-styleguide_ratio-bg"></div>
                  </div>
                </div>
                <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe430-fd29182f" class="w-layout-grid rl-styleguide_item">
                  <div id="w-node-dc319a85-be1c-d065-b141-7dd8035fe431-fd29182f" class="rl-styleguide_label">inherit-color</div>
                  <div class="inherit-color">
                    <div class="rl-styleguide_color-spacer"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

export default function StyleGuide() {
  useEffect(() => {
    document.documentElement.setAttribute('data-wf-page', wfPageId);
    document.title = pageTitle;
  }, []);

  return <div dangerouslySetInnerHTML={{__html: html}} />;
}
