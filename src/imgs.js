const files = import.meta.glob('./Imgs/**/*.{png,jpg,jpeg,JPG,svg,webp,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function imgUrl(path) {
  if (!path) return ''
  const name = path.split('/').pop()
  const key = Object.keys(files).find((k) => k.endsWith('/' + name))
  return key ? files[key] : path
}
