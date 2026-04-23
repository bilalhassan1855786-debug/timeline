// lib/upload.ts

export const uploadFile = async (file: File) => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUD_NAME;
  const preset = process.env.NEXT_PUBLIC_UPLOAD_PRESET;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", preset!);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await res.json();
  return data.secure_url;
};