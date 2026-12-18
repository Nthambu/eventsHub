
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 0,
    "route": "/"
  },
  {
    "renderMode": 0,
    "route": "/event/*"
  },
  {
    "renderMode": 1,
    "route": "/checkout"
  },
  {
    "renderMode": 1,
    "route": "/success"
  },
  {
    "renderMode": 0,
    "route": "/privacy-policy"
  },
  {
    "renderMode": 0,
    "route": "/refund-policy"
  },
  {
    "renderMode": 0,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 3324, hash: '1f7054c3a19c2acedc9a420380a4fda30c4489c90db26072be5f9fa6b2481208', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 3864, hash: '12dd49cf84d50287141279152a81a948ffc6eb34c5ec3c1f5e16eabc104dcf04', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)}
  },
};
