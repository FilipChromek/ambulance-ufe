import { newE2EPage } from '@stencil/core/testing';

describe('fch-ambulance-wl-list', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<fch-ambulance-wl-list></fch-ambulance-wl-list>');

    const element = await page.find('fch-ambulance-wl-list');
    expect(element).toHaveClass('hydrated');
  });
});
