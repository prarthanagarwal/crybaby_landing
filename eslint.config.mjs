import next from 'eslint-config-next/core-web-vitals'

const config = [...next, { ignores: ['.next/', 'ui-screens/', 'next-env.d.ts'] }]
export default config
