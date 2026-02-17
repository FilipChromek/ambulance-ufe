import { newSpecPage } from '@stencil/core/testing';
import { FchAmbulanceWlList } from '../fch-ambulance-wl-list';

describe('fch-ambulance-wl-list', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [FchAmbulanceWlList],
      html: `<fch-ambulance-wl-list></fch-ambulance-wl-list>`,
    });
    expect(page.root).toEqualHtml(`
      <fch-ambulance-wl-list>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </fch-ambulance-wl-list>
    `);
  });
});
