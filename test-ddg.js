const { image_search } = require('duckduckgo-images-api');
image_search({ query: "Old Delhi railway station exterior", moderate: true }).then(res => console.log(res[0].image)).catch(e => console.error(e));
