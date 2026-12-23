import assert from 'node:assert/strict';
import test from 'node:test';
import { createApiInstance } from '../dist/index.js';

for (const fromBlank of [true, false]) {
  test(`create from ${fromBlank ? 'blank' : 'template'} without reading the user profile`, async () => {
    const api = createApiInstance({});
    const requests = [];
    api.http.defaults.adapter = async ({ method, url, data }) => {
      const path = new URL(url).pathname.replace(/^\/v1\.0/, '');
      requests.push([method, path, data && JSON.parse(data)]);
      const result = path.endsWith('/drive') ? { id: 'drive' }
        : path.endsWith('/template.aspx') ? { id: 'template' }
        : { id: 'file', listItem: { id: '42' }, webUrl: 'https://example.org/page.aspx' };
      return { status: 200, data: result };
    };

    const url = await api.sitePages.copyPage('site', 'list', 'page', 'My page', 'template.aspx', fromBlank, 'Parent', 7);
    assert.equal(url, 'https://example.org/page.aspx');
    assert.deepEqual(requests.map(([method, path]) => [method, path]), [
      ['get', '/sites/site/lists/list/drive'],
      ...(fromBlank ? [['post', '/sites/site/pages']] : [
        ['get', '/sites/site/drives/drive/root:/template.aspx'],
        ['post', '/sites/site/drives/drive/items/template/copy']
      ]),
      ['get', '/sites/site/drives/drive/root:/page.aspx'],
      ['patch', '/sites/site/lists/list/items/42/fields']
    ]);
    assert.deepEqual(requests.at(-1)[2], { Title: 'My page', Parent: 7 });
  });
}
