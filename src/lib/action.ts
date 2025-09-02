"use server";

export const getComponent = async (fileName: string) => {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  const file = `${fileName}.json`;

  const res = await fetch(`${baseUrl}/r/${file}`, { cache: "force-cache" });
  if (!res.ok) throw new Error("Component not found");

  const data = await res.json();
  return data.files?.[0]?.content ?? "";
};

export type CopyComponentState = {
  error: string;
  content: string;
  success: boolean;
};

export const copyComponent = async (
  prevState: CopyComponentState,
  formData: FormData
) => {
  try {
    const fileName = formData.get("fileName") as string;

    if (!fileName) {
      return { error: "File name not found", content: "", success: false };
    }

    const content = await getComponent(fileName);

    if (!content) {
      return { error: "Component not found", content: "", success: false };
    }

    return { error: "", content, success: true };
  } catch (error) {
    console.error(error);
    return { error: "Failed to copy component", content: "", success: false };
  }
};
