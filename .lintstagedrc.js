export default {
  '*.{js,jsx,ts,tsx,vue}': ['eslint --fix', 'prettier --write'],
  '*.{css,scss,less,vue}': ['stylelint --fix'],
  '*.{json,md,yml,yaml}': ['prettier --write'],
};
