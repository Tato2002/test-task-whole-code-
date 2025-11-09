
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/test-task/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/test-task/home",
    "route": "/test-task"
  },
  {
    "renderMode": 2,
    "route": "/test-task/home"
  },
  {
    "renderMode": 2,
    "route": "/test-task/users"
  },
  {
    "renderMode": 2,
    "route": "/test-task/posts"
  },
  {
    "renderMode": 2,
    "route": "/test-task/todos"
  },
  {
    "renderMode": 2,
    "route": "/test-task/events"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 508, hash: 'f4fd5305d88ef769ed28f14fca026966f0708b69de3cccba1f1095246c48a864', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1021, hash: 'a48c6b1196e340d64801d436aca4b1cdd3b816b88f8ecbfc60de2184a708293f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 3985, hash: '45c8e7487f6bd05968b1b6cc0e2050ca5388c4bd459c1eba2250ec60974c0d24', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'events/index.html': {size: 16874, hash: '38becb6ecdf3c8a633f20dda19587e49769168627fe5e304cd71d31735142c08', text: () => import('./assets-chunks/events_index_html.mjs').then(m => m.default)},
    'todos/index.html': {size: 4429, hash: '8332b7c402883a746a5ae392a80e2ef442b3ac9f5f81a66fb377d25f133019d3', text: () => import('./assets-chunks/todos_index_html.mjs').then(m => m.default)},
    'users/index.html': {size: 15697, hash: '7bd81d0732c12396e14ff93306a6d436869080f8a21a74e42fe737eae7795d6c', text: () => import('./assets-chunks/users_index_html.mjs').then(m => m.default)},
    'posts/index.html': {size: 66732, hash: '4e43e5a91ddee66462afeb0c82f93834e033d6f278efb83870135fe92fec0452', text: () => import('./assets-chunks/posts_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
