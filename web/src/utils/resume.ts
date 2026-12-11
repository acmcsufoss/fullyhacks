import { getBlob, ref } from "firebase/storage";
import { storage } from "../firebase";

export const getResumeUrl = async (resumePath: string): Promise<string> => {
  const blob = await getBlob(ref(storage, resumePath));
  return URL.createObjectURL(blob);
};