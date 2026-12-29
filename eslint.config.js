//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

export default [
	// Plain JS configs sit outside the TypeScript project the parser needs
	{ ignores: ['eslint.config.js', 'prettier.config.js', 'tailwind.config.js'] },
	...tanstackConfig,
]
