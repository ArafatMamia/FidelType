/** @type {import('next').NextConfig} */
module.exports = {
  // The language selection page is the entry point.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/language.html' }],
      afterFiles: [],
      fallback: [],
    };
  },
};
