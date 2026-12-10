/** @type {import('next').NextConfig} */
module.exports = {
  // The course map is the first page. It lives at public/index.html.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/index.html' }],
      afterFiles: [],
      fallback: [],
    };
  },
};
