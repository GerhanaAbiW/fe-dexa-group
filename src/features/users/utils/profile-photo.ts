const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png'])
const MAX_SOURCE_SIZE = 5 * 1024 * 1024
const MAX_DIMENSION = 720

const loadImage = (url: string): Promise<HTMLImageElement> => new Promise((resolve, reject) => {
  const image = new Image()
  image.onload = () => resolve(image)
  image.onerror = () => reject(new Error('File gambar tidak dapat dibaca.'))
  image.src = url
})

export const prepareProfilePhoto = async (file: File): Promise<string> => {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Format foto harus JPG, JPEG, atau PNG.')
  }
  if (file.size > MAX_SOURCE_SIZE) {
    throw new Error('Ukuran foto maksimal 10 MB.')
  }

  const objectUrl = URL.createObjectURL(file)
  try {
    const image = await loadImage(objectUrl)
    const scale = Math.min(1, MAX_DIMENSION / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Foto tidak dapat diproses oleh browser.')
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL(file.type, file.type === 'image/jpeg' ? 0.84 : undefined)
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

export const profilePhotoDataUrlToBlob = (dataUrl: string): Blob => {
  const [metadata, encodedData] = dataUrl.split(',', 2)
  const contentType = metadata.match(/^data:([^;]+);base64$/)?.[1]
  if (!contentType || !encodedData) throw new Error('Foto profil tidak valid.')

  const binary = atob(encodedData)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return new Blob([bytes], { type: contentType })
}
