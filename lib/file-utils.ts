export const convertFileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}

export const handleImageUpload = async (): Promise<string | null> => {
  return new Promise((resolve) => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        try {
          const base64 = await convertFileToBase64(file)
          resolve(base64)
        } catch (error) {
          console.error("Error converting file:", error)
          resolve(null)
        }
      } else {
        resolve(null)
      }
    }
    input.click()
  })
}
