import terser from '@rollup/plugin-terser';

export default [
  {
    input: 'src/tableflow.js',
    output: { file: 'dist/tableflow.js', format: 'umd', name: 'TableFlow' }
  },
  {
    input: 'src/tableflow.js',
    plugins: [terser()],
    output: { file: 'dist/tableflow.min.js', format: 'umd', name: 'TableFlow' }
  }
];